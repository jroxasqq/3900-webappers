from flask import jsonify, request
from bson import ObjectId
from functions.helpers import verify_token, generate_join_code

def get_user_classrooms(user_id, db):
    # Convert id to ObjectID
    try:
        obj_user_id = ObjectId(user_id)
    except Exception:
        return jsonify({"error": "invalid user ID format"}), 400

    # Search DB for user
    found_user = db.users.find_one({"_id": obj_user_id}, {"hashed_password": 0, "tokens": 0})
    if not found_user:
        return jsonify({"error": "user not found"}), 404

    classrooms = db.classrooms.find({
        '$or': [
            {'educators': str(user_id)},
            {'students': str(user_id)}
        ]
    })

    classroom_list = []
    for classroom in classrooms:
        classroom_list.append({
            "classroom_id": str(classroom['_id']),
            "code": classroom['course_code'],
            "name": classroom['name'],
            "term": classroom['term'],
            "colour": classroom['colour'],
            "archived": classroom['archived']
        })

    return jsonify(classroom_list), 200

def join_classroom(db, secret_key):

    auth_header = request.headers.get('Authorization')
    if auth_header:
        token = auth_header.split(" ")[1]
    else:
        return jsonify({"error": "token is missing"}), 401

    data = request.json
    join_code = data.get('join_code')
    if not join_code:
        return jsonify({"error": "join_code is missing"}), 400

    payload = verify_token(token, secret_key)
    if payload is None:
        return jsonify({"error": "invalid token"}), 401

    user_id = payload.get('user_id')

    # Convert id to ObjectID
    try:
        obj_user_id = ObjectId(user_id)
    except Exception:
        return jsonify({"error": "invalid user ID format"}), 400

    # Search DB for user
    user = db.users.find_one({"_id": obj_user_id}, {"hashed_password": 0, "tokens": 0})
    if not user:
        return jsonify({"error": "user not found"}), 404

    classroom = db.classrooms.find_one({'join_code': join_code})
    if classroom:
        if user['role'] == 'student':
            db.classrooms.update_one({'join_code': join_code}, {'$addToSet': {'students': user_id}})
            response = {
                'message': f"{user['name']} joined classroom {classroom['name']} successfully.",
                'classroomId': str(classroom['_id'])
            }
        else:
            return jsonify({"error": "only students can use the student join code"}), 400
    else:
        classroom = db.classrooms.find_one({'instructor_code': join_code})
        if classroom:
            if user['role'] == 'educator':
                db.classrooms.update_one({'instructor_code': join_code}, {'$addToSet': {'educators': user_id}})
                response = {
                    'message': f"{user['name']} joined classroom {classroom['name']} successfully.",
                    'classroomId': str(classroom['_id'])
                }
            else:
                return jsonify({"error": "only educators can use the educator join code"}), 400
        else:
            return jsonify({"error": "join code is not valid"}), 404

    return jsonify(response)

def remove_users(db, classroom_id):
    data = request.json
    user_ids = data.get('user_ids', [])
    invalid_ids = []
    removed_ids = []

    # Check format
    try:
        obj_class_id = ObjectId(classroom_id)
    except Exception:
        return jsonify({"error": "invalid classroom id format"}), 400

    # Query the database
    classroom = db.classrooms.find_one({"_id": obj_class_id})
    if not classroom:
        return jsonify({"error": "Classroom not found"}), 404

    for user_id in user_ids:
        # Convert id to ObjectID
        try:
            obj_user_id = ObjectId(user_id)
        except Exception:
            invalid_ids.append(str(user_id))
            continue

        # Search DB for user
        found_user = db.users.find_one({"_id": obj_user_id}, {"hashed_password": 0, "tokens": 0})
        if not found_user:
            invalid_ids.append(user_id)
        else:
            if user_id in classroom['educators']:
                if len(classroom['educators']) <= 1:
                    return jsonify({"error": f"Cannot remove educator {user_id}, they are the only educator in the classroom."}), 400
                else:
                    db.classrooms.update_one(
                        {'_id': ObjectId(classroom_id)},
                        {'$pull': {'educators': user_id}}
                    )
                    removed_ids.append(user_id)
            else:
                db.classrooms.update_one(
                    {'_id': ObjectId(classroom_id)},
                    {'$pull': {'students': user_id}},
                )
                removed_ids.append(user_id)

    if invalid_ids:
        return jsonify({"error": f"Invalid user IDs: {invalid_ids}"}), 400

    return jsonify({"message": f"Users {removed_ids} removed successfully"}), 200

def create_classroom(db, blacklist, secret_key):

    # Extract token from Authorization Header
    auth_header = request.headers.get('Authorization')
    if auth_header:
        token = auth_header.split(" ")[1]
    else:
        return jsonify({"error": "token is missing"}), 401

    payload = verify_token(token, secret_key)
    if payload is None:
        return jsonify({"error": "invalid token"}), 401

    # check if token is blacklisted
    if blacklist.find_one({"token": token}) is not None:
        return jsonify({"error": "invalid token"}), 401

    classroom_data = request.json
    if not classroom_data:
        return jsonify({"error": "no data provided"}), 400

    course_code = classroom_data.get('course_code')
    name = classroom_data.get('name')
    term = classroom_data.get('term')
    colour = classroom_data.get('colour')
    creator_id = payload.get('user_id')

    if not course_code or not name or not term or not colour:
        return jsonify({"error": "missing required fields"}), 400

    query = {
        "name": name,
        "course_code": course_code,
        "term": term,
        "educators": creator_id
    }

    found_classroom = db.classrooms.find_one(query)
    if found_classroom:
        return jsonify({"error": "classroom already exists"}), 400

    classroom_document = {
        "name": name,
        "course_code": course_code,
        "term": term,
        "colour": colour,
        "instructor_code": generate_join_code(),
        "join_code": generate_join_code(),
        "educators": [creator_id],
        "tutorials": [],
        "students": [],
        "archived": False
    }

    insert = db.classrooms.insert_one(classroom_document)

    return jsonify({
        "classroom_id": str(insert.inserted_id),
        "message": "classroom created successfully"
    }), 201

def get_classroom(db, classroom_id, secret_key):
    # Extract token and verify
    auth_header = request.headers.get('Authorization')
    if not auth_header:
        return jsonify({"error": "token is missing"}), 401

    token = auth_header.split(" ")[1]
    payload = verify_token(token, secret_key)
    if not payload:
        return jsonify({"error": "Invalid token"}), 401

    # Check format
    try:
        obj_class_id = ObjectId(classroom_id)
    except Exception:
        return jsonify({"error": "invalid classroom id format"}), 400

    # Query the database
    classroom = db.classrooms.find_one({"_id": obj_class_id})
    if not classroom:
        return jsonify({"error": "Classroom not found"}), 404

    # Convert ObjectId to string
    classroom['_id'] = str(classroom['_id'])

    return jsonify(classroom), 200

def update_classroom(db, classroom_id, secret_key):
    # Extract token and verify
    auth_header = request.headers.get('Authorization')
    if not auth_header:
        return jsonify({"error": "token is missing"}), 401

    token = auth_header.split(" ")[1]
    payload = verify_token(token, secret_key)
    if not payload:
        return jsonify({"error": "Invalid token"}), 401

    # Check format
    try:
        obj_class_id = ObjectId(classroom_id)
    except Exception:
        return jsonify({"error": "invalid classroom id format"}), 400

    # Query the database
    classroom = db.classrooms.find_one({"_id": obj_class_id})
    if not classroom:
        return jsonify({"error": "Classroom not found"}), 404

    # Get updated data
    update_data = request.json
    if not update_data:
        return jsonify({"error": "no data provided"}), 400
    # Prepare the update document
    update_fields = {}
    allowed_updates = ['name', 'course_code', 'term', 'colour', 'educators', 'tutorials', 'students', 'instructor_code', 'join_code', 'archived']
    for field in allowed_updates:
        if field in update_data:
            if field in ['educators', 'tutorials', 'students'] and not isinstance(update_data[field], list):
                return jsonify({"error": f"{field} must be a list"}), 400
            update_fields[field] = update_data[field]

    # Check if there are any fields to update
    if not update_fields:
        return jsonify({"error": "no fields to update"}), 400

    # Update the classroom in the database
    db.classrooms.update_one({"_id": obj_class_id}, {"$set": update_fields})

    return jsonify({
        "message": "classroom updated successfully"
    }), 200

def delete_classroom(db, classroom_id, secret_key):

    # Extract token and verify
    auth_header = request.headers.get('Authorization')
    if not auth_header:
        return jsonify({"error": "token is missing"}), 401

    token = auth_header.split(" ")[1]
    payload = verify_token(token, secret_key)
    if not payload:
        return jsonify({"error": "Invalid token"}), 401

    # Check format of classroom_id
    try:
        obj_class_id = ObjectId(classroom_id)
    except Exception:
        return jsonify({"error": "invalid classroom id format"}), 400

    # Check if the classroom exists
    classroom = db.classrooms.find_one({"_id": obj_class_id})
    if not classroom:
        return jsonify({"error": "Classroom not found"}), 404

    tutorials = db.tutorials.find({"classroom_id": classroom_id})

    # Delete associated content
    for tutorial in tutorials:
        db.content.delete_many({"tutorial_id": str(tutorial["_id"])})

    # Delete all tutorials in this classroom
    db.tutorials.delete_many({"classroom_id": classroom_id})

    # Delete the classroom
    delete_result = db.classrooms.delete_one({"_id": obj_class_id})
    if delete_result.deleted_count == 0:
        return jsonify({"error": "Failed to delete classroom"}), 500

    return jsonify({"message": "Classroom deleted successfully"}), 200