from flask import jsonify, request
from bson import ObjectId
from functions.helpers import verify_token
from datetime import datetime, timezone

def create_tutorial(db, classroom_id, secret_key, blacklist):
    """    if request.method == 'OPTIONS':
        response = make_response()
        response.headers["Access-Control-Allow-Origin"] = "http://localhost:3000"  # Update as needed
        response.headers["Access-Control-Allow-Methods"] = "POST, OPTIONS"
        response.headers["Access-Control-Allow-Headers"] = "Authorization, Content-Type"
        return response, 200
    Creates a new tutorial within a classroom if the user is an educator
    
    Input:
        - classroom_id (str): ID of the classroom
        - Request body including tutorial details
    
    Output:
        - Successful: 201 with a success message
        - Unsuccessful: 400,401,404
    """
    response_data = request.json or {}  # Use empty dict if no data
    next_id = None

    # Extract token from Authorization Header
    auth_header = request.headers.get('Authorization')
    if auth_header:
        token = auth_header.split(" ")[1]
    else:
        return jsonify({"error": "token is missing"}), 401

    # Verify token
    payload = verify_token(token, secret_key)
    if payload is None:
        return jsonify({"error": "invalid token"}), 401

    # Check if token is blacklisted
    if blacklist.find_one({"token": token}) is not None:
        return jsonify({"error": "invalid token"}), 401

    user = db.users.find_one({'_id': ObjectId(payload.get('user_id'))})
    if user['role'] != 'educator':
        return jsonify({"error": "Only educators can create tutorials"}), 401

    try:
        obj_class_id = ObjectId(classroom_id)
    except Exception:
        return jsonify({"error": "invalid classroom id format"}), 400

    classroom = db.classrooms.find_one({"_id": obj_class_id})
    if not classroom:
        return jsonify({"error": "Classroom not found"}), 404

    tutorial_data = request.json
    if not tutorial_data:
        return jsonify({"error": "no data provided"}), 400

    title = tutorial_data.get('title')
    description = tutorial_data.get('description')
    deadline = tutorial_data.get('deadline')
    release_date = tutorial_data.get('release_date')
    status = tutorial_data.get('status')
    visibility = tutorial_data.get('visibility')
    colour = tutorial_data.get('colour')
    has_opened = tutorial_data.get('has_opened')

    if not title or not description or not deadline or not release_date or not status or not visibility:
        return jsonify({"error": "missing required fields"}), 400

    found_tutorial = db.tutorials.find_one({"title": title, "classroom_id": obj_class_id})
    if found_tutorial:
        return jsonify({"error": "tutorial with the same name already exists"}), 400

    tutorial_document = {
        "title": title,
        "description": description,
        "deadline": deadline,
        "release_date": release_date,
        "status": status,
        "visibility": visibility,
        "colour": colour,
        "creator_id": payload.get('user_id'),
        "classroom_id": str(obj_class_id),
        "order": [],
        "has_opened": has_opened,
    }

    insert = db.tutorials.insert_one(tutorial_document)
    return jsonify({
        "tutorial_id": str(insert.inserted_id),
        "message": "tutorial created successfully"
    }), 201

def get_classroom_tutorials(db, classroom_id, secret_key, blacklist):
    """
    Retrieves data from all tutorials within a classroom
    
    Input:
        - classroom_id (str): ID of the classroom
    
    Output:
        - Successful: 200 with a list of tutorials
        - Unsuccessful: 400, 401, 404
    """
    auth_header = request.headers.get('Authorization')
    if auth_header:
        token = auth_header.split(" ")[1]
    else:
        return jsonify({"error": "token is missing"}), 401

    payload = verify_token(token, secret_key)
    if payload is None:
        return jsonify({"error": "invalid token"}), 401

    if blacklist.find_one({"token": token}) is not None:
        return jsonify({"error": "invalid token"}), 401

    try:
        obj_class_id = ObjectId(classroom_id)
    except Exception:
        return jsonify({"error": "invalid classroom id format"}), 400

    classroom = db.classrooms.find_one({"_id": obj_class_id})
    if not classroom:
        return jsonify({"error": "Classroom not found"}), 404

    is_educator = payload.get("user_id") in classroom.get("educators")
    current_time = datetime.now(timezone.utc).replace(tzinfo=timezone.utc)
    tutorials = db.tutorials.find({"classroom_id": classroom_id})
    tutorial_list = []

    # iterate over tutorials and add them into list
    for tutorial in tutorials:
        # skip non-educators for unopened tutorials
        has_opened = tutorial.get("has_opened") != "1970-01-01T00:00:00.000Z"
        if not has_opened and not is_educator:
            continue
        
        
        # if has_opened == False:
        #     if tutorial["visibility"] == "only me":
        #         if tutorial["creator_id"] == user_id:
        #             tutorial_list.append(tutorial)
        #     elif tutorial["visibility"] == "only educators":
        #         if user_id in classroom.get("educators"):
        #             tutorial_list.append(tutorial)
        #     elif tutorial["visibility"] == "all class members":
        #         tutorial_list.append(tutorial)

        # determine status of tutorial 
        status = "closed"
        if tutorial.get("status") == "scheduled" or tutorial.get("status") == "schedule":
            release_date = datetime.strptime(tutorial.get("release_date"), "%Y-%m-%dT%H:%M:%S.%fZ").replace(tzinfo=timezone.utc)
            deadline = datetime.strptime(tutorial.get("deadline"), "%Y-%m-%dT%H:%M:%S.%fZ") .replace(tzinfo=timezone.utc)
            if release_date <= current_time:
                # Update the classroom in the database
                db.tutorials.update_one({"_id": tutorial.get("_id")}, {"$set": { "has_opened": tutorial.get("release_date") }})
                if current_time < deadline:
                    status = "open"
        else:
            status = tutorial.get("status")

        # Determine progress and current content of tutorial
        progress_document = db.tutorial_progress.find_one({
            "user_id": payload.get("user_id"),
            "tutorial_id": str(tutorial['_id'])
        })


        progress_state = progress_document["state"] if progress_document else "not_started"

        if progress_state == "in_progress":
             current_content = progress_document["content_id"]
        else:
            current_content = tutorial.get("order")[0] if tutorial.get("order") else None
            
        tutorial_list.append({
            "tutorial_id": str(tutorial['_id']),
            "title": tutorial['title'],
            "description": tutorial['description'],
            "deadline": tutorial['deadline'],
            "release_date": tutorial['release_date'],
            "status": status,
            "visibility": tutorial.get('visibility'),
            "colour": tutorial.get('colour'),
            "progress_state": progress_state,
            "current_content": current_content
        })

    return jsonify(tutorial_list), 200

def get_tutorial(db, tutorial_id, secret_key):
    """
    Retrieves details of a tutorial by its ID
    
    Input:
        - tutorial_id (str): ID of the tutorial
    
    Output:
        - Successful: 200 with tutorial details
        - Unsuccessful: 400, 401, 404
    """
    # Extract token and verify
    auth_header = request.headers.get('Authorization')
    if not auth_header:
        return jsonify({"error": "token is missing"}), 401

    token = auth_header.split(" ")[1]
    payload = verify_token(token, secret_key)
    if not payload:
        return jsonify({"error": "Invalid token"}), 401

    # Check format of tutorial_id
    try:
        obj_tutorial_id = ObjectId(tutorial_id)
    except Exception:
        return jsonify({"error": "invalid tutorial id format"}), 400

    # Query the database
    tutorial = db.tutorials.find_one({"_id": obj_tutorial_id})
    if not tutorial:
        return jsonify({"error": "Tutorial not found"}), 404
    
    # Determine progress and current content for user
    progress_document = db.tutorial_progress.find_one({
        "user_id": payload.get("user_id"),
        "tutorial_id": tutorial_id
    })
    
    progress_state = progress_document["state"] if progress_document else "not_started"
    if progress_state == "in_progress":
        current_content = progress_document["content_id"]
    else:
        current_content = tutorial.get("order")[0] if tutorial.get("order") else None

    # Convert ObjectId to string
    tutorial['_id'] = str(tutorial['_id'])
    tutorial['progress_state'] = progress_state
    tutorial['current_content'] = current_content

    return jsonify(tutorial), 200

def update_tutorial(db, tutorial_id, secret_key):
    """
    Updates details of a tutorial by its ID.
    
    Input:
        - tutorial_id (str): ID of the tutorial
        - Request body with fields to update
    
    Output:
        - Successful: 200 with a success message
        - Unsuccessful: 400, 401, 404
    """

    # Extract token and verify
    auth_header = request.headers.get('Authorization')
    if not auth_header:
        return jsonify({"error": "token is missing"}), 401

    token = auth_header.split(" ")[1]
    payload = verify_token(token, secret_key)
    if not payload:
        return jsonify({"error": "Invalid token"}), 401

    # Check format of tutorial_id
    try:
        obj_tutorial_id = ObjectId(tutorial_id)
    except Exception:
        return jsonify({"error": "invalid tutorial id format"}), 400

    # Query the database
    tutorial = db.tutorials.find_one({"_id": obj_tutorial_id})
    if not tutorial:
        return jsonify({"error": "Tutorial not found"}), 404

    # Get updated data
    update_data = request.json
    if not update_data:
        return jsonify({"error": "no data provided"}), 400

    # Prepare the update document
    update_fields = {}
    allowed_updates = ['title', 'description', 'deadline', 'release_date', 'status', 'visibility', 'colour', 'order', 'has_opened']

    for field in allowed_updates:
        if field in update_data:
            if field in ['educators', 'tutorials', 'students'] and not isinstance(update_data[field], list):
                return jsonify({"error": f"{field} must be a list"}), 400
            update_fields[field] = update_data[field]

    # Check if there are any fields to update
    if not update_fields:
        return jsonify({"error": "no fields to update"}), 400

    # Update the tutorial in the database
    db.tutorials.update_one({"_id": obj_tutorial_id}, {"$set": update_fields})

    return jsonify({
        "message": "tutorial updated successfully"
    }), 200

def delete_tutorial(db, tutorial_id, secret_key):
    """
    Deletes a tutorial and its associated content by its ID
    
    Input:
        - tutorial_id (str): ID of the tutorial
    
    Output:
        - Successful: 200 with a success message
        - Unsuccessful: 400, 401, 404, 500
    """

    # Extract token and verify
    auth_header = request.headers.get('Authorization')
    if not auth_header:
        return jsonify({"error": "token is missing"}), 401

    token = auth_header.split(" ")[1]
    payload = verify_token(token, secret_key)
    if not payload:
        return jsonify({"error": "Invalid token"}), 401

    # Check format of tutorial_id
    try:
        obj_tutorial_id = ObjectId(tutorial_id)
    except Exception:
        return jsonify({"error": "invalid tutorial id format"}), 400

    # Query the database
    tutorial = db.tutorials.find_one({"_id": obj_tutorial_id})
    if not tutorial:
        return jsonify({"error": "Tutorial not found"}), 404

    # Delete associated content
    db.content.delete_many({"tutorial_id": tutorial_id})

    # Delete the tutorial
    delete_result = db.tutorials.delete_one({"_id": obj_tutorial_id})
    if delete_result.deleted_count == 0:
        return jsonify({"error": "Failed to delete tutorial"}), 500

    return jsonify({"message": "Tutorial deleted successfully"}), 200

def save_progresss(db, tutorial_id, content_id, secret_key):
    progress_data = request.json

    # Extract token and verify
    auth_header = request.headers.get('Authorization')
    if not auth_header:
        return jsonify({"error": "token is missing"}), 401

    token = auth_header.split(" ")[1]
    payload = verify_token(token, secret_key)
    if not payload:
        return jsonify({"error": "Invalid token"}), 401

    # Check format of tutorial_id
    try:
        tutorial_id = ObjectId(tutorial_id)
        content_id = ObjectId(content_id)
    except Exception:
        return jsonify({"error": "invalid id format"}), 400


    # Check for valid tutorial and content_id
    tutorial = db.tutorials.find_one({"_id": tutorial_id})
    if not tutorial: return jsonify({"error": "Tutorial not valid"}), 404
    content = db.content.find_one({"_id": content_id})
    if not content: return jsonify({"error": "Content not valid"}), 404

    # Ensure valid state value
    valid_states = {"in_progress", "complete"}
    state = progress_data.get("state")
    if state not in valid_states:
        return jsonify({"error": "Invalid state"}), 400

    # insert into database or update if already exists
    db.tutorial_progress.update_one(
        {
            "user_id": payload.get("user_id"),
            "tutorial_id": str(tutorial_id),
        },
        {
            "$set": {
                "state": state,
                "content_id": str(content_id)
            }
        },
        upsert=True
    )

    return jsonify({"message": "progress updated successfully"}), 201

def duplicate_tutorial(db, tutorial_id, secret_key, blacklist):
    classroom_id = request.json.get("classroom_id")

    # Extract and verify the authorization token
    auth_header = request.headers.get('Authorization')
    if auth_header:
        token = auth_header.split(" ")[1]
    else:
        return jsonify({"error": "token is missing"}), 401

    payload = verify_token(token, secret_key)
    if payload is None:
        return jsonify({"error": "invalid token"}), 401

    if blacklist.find_one({"token": token}) is not None:
        return jsonify({"error": "invalid token"}), 401
    
    # Fetch the tutorial and classroom
    tutorial = db.tutorials.find_one({"_id": ObjectId(tutorial_id)})
    if not tutorial:
        return jsonify({"error": "Tutorial not found"}), 404

    classroom = db.classrooms.find_one({"_id": ObjectId(classroom_id)})
    if not classroom:
        return jsonify({"error": "Classroom not found"}), 404
    
    # get content order
    original_content_order = tutorial.get("order", [])
    new_content_order = []
    
    # Modify new tutorial object
    tutorial.pop("_id", None)
    tutorial.update({
        "status": "closed",
        "has_opened": "1970-01-01T00:00:00.000Z",
        "deadline": "1970-01-01T00:00:00.000Z",
        "release_date": "1970-01-01T00:00:00.000Z",
        "visibility": "only educators",
        "creator_id": payload.get("user_id"),
        "classroom_id": classroom_id,
        "order": []
    })

    # insert new tutorial object 
    new_tutorial_id = db.tutorials.insert_one(tutorial).inserted_id

    # iterate through content and make duplicate objects 
    for content_id in original_content_order:
        content_object = db.content.find_one({"_id": ObjectId(content_id)})
        content_object.pop("_id", None)
        content_object["tutorial_id"] = str(new_tutorial_id)

        new_content_id = db.content.insert_one(content_object).inserted_id
        new_content_order.append(str(new_content_id))

    # update the order of content in new tutorial
    db.tutorials.update_one(
        {"_id": ObjectId(new_tutorial_id)}, 
        {"$set": {"order": new_content_order}}
    )

    # iterate through new content objects and update their pathways with new ids
    for content_id in new_content_order:
        content  = db.content.find_one({"_id": ObjectId(content_id)})
        adaptive_type = content["adaptive_pathway"]["type"]

        if adaptive_type == "none":
            on_next_id = content["adaptive_pathway"]["on_next"]
            if on_next_id == "End": continue

            index = original_content_order.index(on_next_id)
            update = {"$set": {"adaptive_pathway.on_next": new_content_order[index]}}
            db.content.update_one({"_id": ObjectId(content_id)}, update)
        elif adaptive_type == "correct and incorrect":
            on_incorrect_id = content["adaptive_pathway"]["on_incorrect"]
            on_correct_id = content["adaptive_pathway"]["on_correct"]
            if on_correct_id != "End":
                index = original_content_order.index(on_correct_id)
                update_correct = {"$set": {"adaptive_pathway.on_correct": new_content_order[index]}}
                db.content.update_one({"_id": ObjectId(content_id)}, update_correct)
            if on_incorrect_id != "End":
                index = original_content_order.index(on_incorrect_id)
                update_incorrect = {"$set": {"adaptive_pathway.on_incorrect": new_content_order[index]}}
                db.content.update_one({"_id": ObjectId(content_id)}, update_incorrect)

        elif adaptive_type == "individual answers":
            pathways = content["adaptive_pathway"]["pathways"]
            for option, next_content_id in pathways.items():
                if next_content_id != "End":
                    index = original_content_order.index(next_content_id)
                    update_pathway = {"$set": {f"adaptive_pathway.pathways.{option}": new_content_order[index]}}
                    db.content.update_one({"_id": ObjectId(content_id)}, update_pathway)
    

    return jsonify({
        "tutorial_id": str(new_tutorial_id),
        "message": "tutorial copied successfully"
    }), 201

