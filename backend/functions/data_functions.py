from flask import jsonify, request
from bson import ObjectId
from functions.helpers import verify_token

def get_tutorial_data(db, classroom_id, tutorial_id, secret_key, blacklist):
    view = request.args.get("view")

    # Grab token from authorisation header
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
    
    # validate tutorial_id format
    try:
        classroom_id = ObjectId(classroom_id)
        tutorial_id = ObjectId(tutorial_id)
    except Exception:
        return jsonify({"error": "Invalid ID format"}), 400

    # Check if the tutorial exists
    tutorial = db.tutorials.find_one({"_id": tutorial_id})
    if not tutorial:
        return jsonify({"error": "Tutorial not found"}), 404
    
    # Check if the class exists
    classroom = db.classrooms.find_one({"_id": classroom_id})
    if not classroom:
        return jsonify({"error": "Classroom not found"}), 404
    
    num_students = len(classroom.get("students"))
    
    # Generate aggregate pipeline to query the database
    if view == "summary":
        pipeline = [

            # get all content objects in tutorial
            {"$match": {"tutorial_id": str(tutorial_id)}},

            # content of type "content" is excluded
            {"$match": {"type": {"$ne": "content"}}},


            {"$set": {
                "_id": {"$toString": "$_id"},
            }},

            # Perform a left join with the responses collection to get response details, if available
            {"$lookup": {
                "from": "responses",
                "localField": "_id",          
                "foreignField": "content_id",    
                "as": "response_data"
            }},

            # Unwind response data, allowing nulls for content without responses
            {"$unwind": {"path": "$response_data", "preserveNullAndEmptyArrays": True}},

            # Grouping response data
            {"$group": {
                "_id": "$_id",
                "title": {"$first": "$title"},
                "total_responses": {"$sum": {"$cond": [{"$ifNull": ["$response_data", False]}, 1, 0]}},
                "correct_responses": {"$sum": {"$cond": [{"$and": ["$response_data.is_correct", {"$ifNull": ["$response_data", False]}]}, 1, 0]}},
                "average_time_taken": {"$avg": "$response_data.time_taken"}
            }},

            # Handle missing values for fields when there are no responses
            {"$set": {
                "total_responses": {"$ifNull": ["$total_responses", 0]},
                "correct_responses": {"$ifNull": ["$correct_responses", 0]},
                "average_time_taken": {"$ifNull": ["$average_time_taken", 0]}
            }},

            # Calculate percentage of correct responses
            {"$addFields": {
                "correct_response_percentage": {
                    "$cond": {
                        "if": {"$eq": ["$total_responses", 0]},
                        "then": 0,
                        "else": {"$round": [{"$multiply": [{"$divide": ["$correct_responses", "$total_responses"]}, 100]}, 0]}
                    }
                },
                "attempt_percentage": {
                    "$cond": {
                        "if": {"$eq": [num_students, 0]},
                        "then": 0,
                        "else": {"$round": [{"$multiply": [{"$divide": ["$total_responses", num_students]}, 100]}, 0]}
                    }
                }
            }},

            # lookup the tutorial to get the order array
            {"$lookup": {
                "from": "tutorials",
                "let": {"tutorial_id": {"$toObjectId": tutorial_id}},
                "pipeline": [
                    {"$match": {"$expr": {"$eq": ["$_id", "$$tutorial_id"]}}}
                ],
                "as": "tutorial_details"
            }},

            # unwind the tutorial details to access the order field
            {"$unwind": {"path": "$tutorial_details", "preserveNullAndEmptyArrays": True}},

            # create a field for the index of content_id in the order array
            {"$addFields": {
                "order": {"$indexOfArray": ["$tutorial_details.order", {"$toString": "$_id"}]}
            }},

            {"$project": {
                "_id": 0,
                "content_id": {"$toString": "$_id"},
                "total_responses": 1,
                "correct_responses": 1,
                "average_time_taken": 1,
                "correct_response_percentage": 1,
                "attempt_percentage": 1,
                "title": 1,
                "order": 1,                
            }}, 

            # sort by order_index
            {"$sort": {"order": 1}},
        ]
        res = list(db.content.aggregate(pipeline))
    elif view == "individual":
        pipeline = [
            {"$match": {"tutorial_id": str(tutorial_id)}},

            {"$group": {
                "_id": "$user_id",
                "total_responses": {"$sum": 1},
                "correct_responses": {"$sum": {"$cond": ["$is_correct", 1, 0]}},
                "total_time_taken": {"$sum": "$time_taken"}
            }},

            # turn user_id int objectId
            {"$set": {
                "_id": {"$toObjectId": "$_id"}
            }},

            # look up user details
            {"$lookup": {
                "from": "users",
                "localField": "_id",
                "foreignField": "_id",
                "as": "user_details"
            }},

            {"$unwind": "$user_details"},

            # Lookup in tutorial_progress to get the "status" field
            {"$lookup": {
                "from": "tutorial_progress",
                "let": {
                    "user_id": {"$toString": "$_id"}, 
                    "tutorial_id": str(tutorial_id)
                },
                "pipeline": [
                    {"$match": {"$expr": {"$and": [
                        {"$eq": ["$user_id", "$$user_id"]},
                        {"$eq": ["$tutorial_id", "$$tutorial_id"]}
                    ]}}},
                    {"$project": {"state": 1, "_id": 0}}
                ],
                "as": "tutorial_progress"
            }},

            {"$unwind": {"path": "$tutorial_progress", "preserveNullAndEmptyArrays": True}},

            {"$project": {
                "_id": 0,
                "user_id": {"$toString": "$_id"},
                "total_responses": 1,
                "correct_responses": 1,
                "total_time_taken": 1,
                "score": {"$round": [{"$multiply": [{"$divide": ["$correct_responses", "$total_responses"]}, 100]}, 0]}, 
                "name": "$user_details.name",
                "z_id": "$user_details.z_id",
                "state": "$tutorial_progress.state"
            }}, 

            {"$sort": {"z_id": 1}}
        ]
        res = list(db.responses.aggregate(pipeline))
    else:
        return jsonify({"error": "Invalid view parameter"}), 400

    return jsonify(res), 200