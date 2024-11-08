from flask import jsonify, request
from bson import ObjectId
from functions.helpers import verify_token, replace_id


def add_content(db, tutorial_id, secret_key, blacklist):
    """
    Adds content to a tutorial

    Input:
        - tutorial_id (str): ID of the tutorial
        - Request body with content details
        - Query param 'section' showing where to insert the content

    Output:
        - Successful: 201 with content ID and success message
        - Unsuccessful: 400, 401, 404
    """
    content_data = request.json

    # extract token from authorisation header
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

    # check if all necesary data is present
    keys = ["type", "title", "adaptive_pathway"]
    if not all(k in content_data for k in keys):
        return jsonify({"error": "missing required data for content"}), 400

    # check if valid tutorial
    found_tutorial = db.tutorials.find_one({"_id": ObjectId(tutorial_id)})
    if not found_tutorial:
        return jsonify({"error": "tutorial does not exist"}), 404

    # add new fields
    content_data["tutorial_id"] = tutorial_id

    # # Get the section query parameter
    # section = request.args.get('section', type=int)
    # if section is None:
    #     return jsonify({"error": "section parameter is required and must be an integer"}), 400

    # retrieve current "order" of tutorial
    content_order = found_tutorial.get("order", [])

    # # Ensure section index is within bounds
    # if section < 0 or section > len(content_order):
    #     return jsonify({"error": "section index out of range"}), 400

    # Insert new content into database
    new_id = db.content.insert_one(content_data).inserted_id

    # insert content ID into order array
    content_order.append(str(new_id))

    # Update order in database
    db.tutorials.update_one(
            {"_id": ObjectId(tutorial_id)},
            {"$set": {"order": content_order}}
    )


    return jsonify({
        "content_id": str(new_id),
        "message": "content added successfully"
    }), 201

def get_content(db, tutorial_id, secret_key, blacklist):
    """
    Retrieves all content for a tutorial, sorted based on ID

    Input:
        - tutorial_id (str): ID of the tutorial

    Output:
        - Successful: 200 with a list of sorted content
        - Unsuccessful: 400, 401, 404
    """
    # Extract token
    auth_header = request.headers.get('Authorization')
    if auth_header:
        token = auth_header.split(" ")[1]
    else:
        return jsonify({"error": "token is missing"}), 401

    # Verify token
    payload = verify_token(token, secret_key)
    if payload is None:
        return jsonify({"error": "invalid token"}), 401

    # Check if token is in blacklist
    if blacklist.find_one({"token": token}) is not None:
        return jsonify({"error": "invalid token"}), 401

    # Check format of id
    try:
        tutorial_id = ObjectId(tutorial_id)
    except Exception:
        return jsonify({"error": "invalid id format"}), 400

    # Check if tutorial exists
    tutorial = db.tutorials.find_one({"_id": tutorial_id})
    if not tutorial:
        return jsonify({"error": "Tutorial not found"}), 404

    # get the order of the questions
    order = tutorial.get("order", [])

    # grab all content for the tutorial
    content_list = list(db.content.find({"tutorial_id": str(tutorial_id)}))

    # Make dictionary for content for easy lookup
    content_dict = {str(content["_id"]): content for content in content_list}

    # Sort the content
    sorted_content_list = [ content_dict[content_id] for content_id in order ]
    for content in sorted_content_list:
        content["_id"] = str(content["_id"])

    return jsonify(sorted_content_list), 200

def update_content(db, tutorial_id, content_id, secret_key, blacklist):
    """
    Updates details of a content section within a tutorial

    Input:
        - tutorial_id (str): ID of the tutorial
        - content_id (str): ID of the content item
        - Request body with updated content details

    Output:
        - Successful: 200 with a success message
        - Unsuccessful: 400, 401, 404
    """
    content_data = request.json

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
        obj_tutorial_id = ObjectId(tutorial_id)
    except Exception:
        return jsonify({"error": "invalid tutorial id format"}), 400

    try:
        obj_content_id = ObjectId(content_id)
    except Exception:
        return jsonify({"error": "invalid content id format"}), 400

    tutorial = db.tutorials.find_one({"_id": obj_tutorial_id})
    if not tutorial:
        return jsonify({"error": "Tutorial not found"}), 404

    content = db.content.find_one({"_id": obj_content_id, "tutorial_id": tutorial_id})
    if not content:
        return jsonify({"error": "Content not found in tutorial"}), 404

    if not content_data:
        return jsonify({"error": "No data provided for update"}), 400

    db.content.update_one({"_id": obj_content_id}, {"$set": content_data})

    return jsonify({"message": "Content updated successfully"}), 200

def delete_content(db, tutorial_id, content_id, secret_key, blacklist):
    """
    Deletes a content item from a tutorial

    Input:
        - tutorial_id (str): ID of the tutorial
        - content_id (str): ID of the content item

    Output:
        - Successful: 200 with a success message
        - Unsuccessful: 400, 401, 404, 500
    """

    # Extract token
    auth_header = request.headers.get('Authorization')
    if auth_header:
        token = auth_header.split(" ")[1]
    else:
        return jsonify({"error": "token is missing"}), 401

    # Verify token
    payload = verify_token(token, secret_key)
    if payload is None:
        return jsonify({"error": "invalid token"}), 401

    # Check if token is in blacklist
    if blacklist.find_one({"token": token}) is not None:
        return jsonify({"error": "invalid token"}), 401

    # Check format of id
    try:
        tutorial_id = ObjectId(tutorial_id)
        content_id = ObjectId(content_id)
    except Exception:
        return jsonify({"error": "invalid id format"}), 400

    # Check if content exists
    content = db.content.find_one({"_id": content_id})
    if not content:
        return jsonify({"error": "content not found"}), 404

    # Delete content ID from the tutorial's order list atomically
    update_result = db.tutorials.update_one(
        {"_id": tutorial_id},
        {"$pull": {"order": str(content_id)}}
    )

    # Check if tutorial exists
    if update_result.matched_count == 0:
        return jsonify({"error": "Tutorial not found"}), 404

    # delete content object
    delete_result = db.content.delete_one({"_id": content_id})
    if delete_result.deleted_count == 0:
        return jsonify({"error": "Failed to delete content"}), 500

    # find all content that is pointing to deleted content
    content_list = db.content.find({"tutorial_id": str(tutorial_id)})

    # replace any occurences of content_id with None
    for c in content_list:
        adaptive_pathway = c.get("adaptive_pathway", None)

        if adaptive_pathway:
            replace_id(adaptive_pathway, str(content_id))

            db.content.update_one(
                {"_id": c["_id"]},
                {"$set": {"adaptive_pathway": adaptive_pathway}}
            )

    return jsonify({"message": "Content deleted successfully"}), 200

def get_tutorial_content(db, tutorial_id, content_id, secret_key, blacklist):
    """
    Retrieves a content item within a tutorial by its ID

    Input:
        - tutorial_id (str): ID of the tutorial
        - content_id (str): ID of the content item

    Output:
        - Successful: 200 with content details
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
        obj_tutorial_id = ObjectId(tutorial_id)
    except Exception:
        return jsonify({"error": "invalid tutorial id format"}), 400

    try:
        obj_content_id = ObjectId(content_id)
    except Exception:
        return jsonify({"error": "invalid content id format"}), 400

    tutorial = db.tutorials.find_one({"_id": obj_tutorial_id})
    if not tutorial:
        return jsonify({"error": "Tutorial not found"}), 404

    content = db.content.find_one({"_id": obj_content_id, "tutorial_id": tutorial_id})
    if not content:
        return jsonify({"error": "Content not found in tutorial"}), 404

    content["_id"] = str(content["_id"])
    content["tutorial_id"] = str(content["tutorial_id"])

    return jsonify(content), 200
