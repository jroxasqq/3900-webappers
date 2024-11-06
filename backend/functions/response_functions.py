from flask import jsonify, request
from bson import ObjectId
from functions.helpers import verify_token

def insert_response(db, tutorial_id, content_id, secret_key, blacklist):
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

    # Check if tutorial and content are valid
    tutorial = db.tutorials.find_one({"_id": ObjectId(tutorial_id)})
    if not tutorial:
        return jsonify({"error": "tutorial does not exist"}), 404

    content = db.content.find_one({"_id": ObjectId(content_id)})
    if not content:
        return jsonify({"error": "content does not exist"}), 404

    # Determine if section type is "content" and skip response data handling if so
    if content.get("type") == "content":
        next_id = content.get("adaptive_pathway", {}).get("on_next")
        return jsonify({
            "next_id": next_id,
            "message": "Content-only section, no answer required"
        }), 201

    # For question sections, process response data normally
    if not response_data:
        return jsonify({"error": "response data is missing"}), 400
    
    is_correct = True

    # check what type of question it is 
    if content.get("type") == "multiple choice":
        is_correct = response_data.get("response") == content.get("correct_answer")
    if content.get("type") == "hotspot":
        is_correct = response_data.get("answer") == content.get("answer_region")

    # Get pathway and determine next question
    path = content.get("adaptive_pathway")
    is_max_attempt = response_data.get("attempt") >= (path.get("attempts") or 1)
    
    if path.get("type") == "correct and incorrect":
        if is_correct:
            next_id = path.get("on_correct")
        elif not is_correct and not is_max_attempt:
            next_id = content_id
        else:
            next_id = path.get("on_incorrect")
    elif path.get("type") == "individual answers":
        next_id = path.get("pathways").get(response_data.get("response"))
        if not is_correct and not is_max_attempt:
            next_id = content_id
    elif path.get("type") == "none":
        next_id = path.get("on_next") if is_correct or is_max_attempt else content_id

    # Insert or update response in DB
    response_data["tutorial_id"] = tutorial_id
    response_data["content_id"] = content_id
    response_data["user_id"] = payload.get("user_id")
    response_data["is_correct"] = is_correct
    
    # FOR if we want to increment time taken instead of updating it 
    # update_query = {
    #     "$set": {key: response_data[key] for key in response_data if key != "time_taken"},  # Set other fields except time_taken
    #     "$inc": {"time_taken": response_data.get("time_taken", 0)}  # Increment time_taken
    # }

    # Upsert the response (update if exists, insert if not)
    db.responses.update_one(
        {"tutorial_id": tutorial_id, "content_id": content_id, "user_id": payload.get("user_id")},
        {"$set": response_data},
        upsert=True
    )

    return jsonify({
        "next_id": next_id,
        "is_correct": is_correct,
        "message": "Response created successfully"
    }), 201

def get_response(db, tutorial_id, secret_key, blacklist):
    # Extract token from Authorization Header
    auth_header = request.headers.get('Authorization')
    if auth_header:
        token = auth_header.split(" ")[1]
    else:
        return jsonify({"error": "token is missing"}), 401

    # verify token
    payload = verify_token(token, secret_key)
    if payload is None:
        return jsonify({"error": "invalid token"}), 401

    # check if token is blacklisted
    if blacklist.find_one({"token": token}) is not None:
        return jsonify({"error": "invalid token"}), 401

    # Check format of ids
    try:
        user_id = ObjectId(payload.get("user_id"))
        tutorial_id = ObjectId(tutorial_id)
    except Exception:
        return jsonify({"error": "invalid id format"}), 400

    # Check if tutorial exists
    tutorial = db.tutorials.find_one({"_id": tutorial_id})
    if not tutorial: return jsonify({"error": "Tutorial not found"}), 404

    # Get content order for tutorial
    content_ids = tutorial.get("order", [])

    responses = []

    # Generate a list of responses
    for content_id in content_ids:
        response = db.responses.find_one({
            "user_id": str(user_id),
            "tutorial_id": str(tutorial_id),
            "content_id": str(content_id)
        })

        content = db.content.find_one({"_id": ObjectId(content_id)})

        if response:
            responses.append({
                "title": content["title"],
                "content_id": str(content_id),
                "is_correct": response["is_correct"],
                "time_taken": response["time_taken"]
            })

    return jsonify(responses), 200

def get_ordered_content(db, tutorial_id, secret_key, blacklist):
    # Extract and validate the token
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

    # Convert user_id and tutorial_id to ObjectId
    try:
        user_id = ObjectId(payload.get("user_id"))
        tutorial_id = ObjectId(tutorial_id)
    except Exception:
        return jsonify({"error": "invalid id format"}), 400

    # Fetch the tutorial and check if it exists
    tutorial = db.tutorials.find_one({"_id": tutorial_id})
    if not tutorial:
        return jsonify({"error": "Tutorial not found"}), 404

    # Get the ordered list of content_ids
    content_ids = tutorial.get("order", [])
    ordered_content = []
    found_last_response = False

    # Fetch each content item in order
    for content_id in content_ids:
        # Fetch content and any existing response for this user
        content = db.content.find_one({"_id": ObjectId(content_id)})
        if content is None:
            continue  # skip any missing content

        response = db.responses.find_one({
            "user_id": str(user_id),
            "tutorial_id": str(tutorial_id),
            "content_id": str(content_id)
        })

        # Build content item with response details if available
        content_data = {
            "content_id": str(content_id),
        }
        
        ordered_content.append(content_data)

        # Stop after the last responded-to section
        if response is None:
            break  # Exit loop once we reach the first unanswered section

    return jsonify(ordered_content), 200