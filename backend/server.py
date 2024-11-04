from flask import Flask, jsonify, request, make_response
from flask_cors import CORS
from pymongo import MongoClient
from dotenv import load_dotenv
from helpers import hash_password, verify_password, generate_secret_key, create_token, verify_token, generate_join_code, replace_id
from bson import ObjectId
from collections import defaultdict
from pprint import pp
from datetime import datetime, timezone
import os


#---------------------------------------------------------------------------------#
#----------------------------------- APP SETUP -----------------------------------#
#---------------------------------------------------------------------------------#

app = Flask(__name__)
CORS(app)

# uri = "mongodb+srv://jacky248199911:iV6Dpj9sm68AQsZy@adaptive-tutorials-clus.zsgje.mongodb.net/?retryWrites=true&w=majority&appName=adaptive-tutorials-cluster"
uri = ("mongodb+srv://jacky248199911:iV6Dpj9sm68AQsZy@adaptive-tutorials-clus.zsgje.mongodb.net/"
       "?retryWrites=true&w=majority&appName=adaptive-tutorials-cluster&ssl=true&tlsAllowInvalidCertificates=true")
client = MongoClient(uri)
generate_secret_key()
load_dotenv()
SECRET_KEY = os.getenv('SECRET_KEY')

def get_db():
    if app.config.get('TESTING'):
        return client['test_db']
    return client['catalyst']

blacklist = get_db().blacklist

#--------------------------------------------------------------------------------#
#------------------------------------ ROUTES ------------------------------------#
#--------------------------------------------------------------------------------#
# Test route
@app.route('/', methods=['GET'])
def hello():
    return "Hello World", 200

# Testing POST
@app.route('/add', methods=['POST'])
def add_data():
    data = request.json
    db = get_db()
    db.users.insert_one(data)
    return jsonify({"message" : "Data added successfully"}), 201

# Testing GET
@app.route('/get', methods=['GET'])
def get_data():
    db = get_db()
    data = list(db.users.find())
    for item in data:
        item['_id'] = str(item['_id'])
    return jsonify(data)

@app.route('/api/auth/register', methods=['POST'])
def register_user():
    db = get_db()
    user_data = request.json

    if not user_data:
        return jsonify({"error": "no data provided"}), 400

    email = user_data.get('email')
    name = user_data.get('name')
    z_id = user_data.get('z_id')
    user_role = user_data.get('role')
    password = user_data.get('password')

    if not name or not email or not z_id or not password or not user_role:
        return jsonify({"error": "missing required fields"}), 400

    existing_user = db.users.find_one({"email": email})
    if existing_user:
        return jsonify({"error": "user is already registered"}), 400

    user_document = {
        "name": name,
        "email": email,
        "z_id": z_id,
        "role": user_role,
        "hashed_password": hash_password(password),
        "is_confirmed": False
    }

    result = db.users.insert_one(user_document)

    return jsonify({
        "user_id": str(result.inserted_id),
        "message": "user registered successfully"
    }), 201

@app.route('/api/auth/login', methods=['POST'])
def user_login():
    db = get_db()
    user_credentials = request.json

    if not user_credentials:
        return jsonify({"error": "no data provided"}), 400

    email = user_credentials.get('email')
    password = user_credentials.get('password')

    if not email or not password:
        return jsonify({"error": "missing required fields"}), 400

    valid_user = db.users.find_one({"email": email})
    if not valid_user:
        return jsonify({"error": "invalid email or password"}), 401

    valid_password = verify_password(password, valid_user.get("hashed_password"))
    if not valid_password:
        return jsonify({"error": "invalid email or password"}), 401

    is_confirmed = valid_user.get("is_confirmed")
    if not is_confirmed:
        return jsonify({"error": "account has not yet been confirmed"}), 403

    token = create_token(str(valid_user.get("_id")), SECRET_KEY)

    return jsonify({
        "user_id": str(valid_user.get('_id')),
        "token": token,
        "message": "user login successful",
        "role": valid_user.get("role"),
    }), 200

@app.route('/api/users/<user_id>/classrooms', methods=['GET'])
def get_user_classrooms(user_id):
    db = get_db()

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

@app.route('/api/classrooms/join', methods=['PUT'])
def join_classroom():
    db = get_db()

    auth_header = request.headers.get('Authorization')
    if auth_header:
        token = auth_header.split(" ")[1]
    else:
        return jsonify({"error": "token is missing"}), 401

    data = request.json
    join_code = data.get('join_code')
    if not join_code:
        return jsonify({"error": "join_code is missing"}), 400

    payload = verify_token(token, SECRET_KEY)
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

@app.route('/api/classrooms/remove_users/<classroom_id>', methods=['DELETE'])
def remove_users(classroom_id):
    db = get_db()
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

@app.route('/api/auth/logout', methods=['POST'])
def user_logout():
    # Extract token from Authorization Header
    auth_header = request.headers.get('Authorization')
    if auth_header:
        token = auth_header.split(" ")[1]
    else:
        return jsonify({"error": "token is missing"}), 401

    # check if valid is invalid
    if verify_token(token, SECRET_KEY) is None:
        return jsonify({"error": "invalid token"}), 401

    # check if token is blacklisted
    if blacklist.find_one({"token": token}) is not None:
        return jsonify({"error": "invalid token"}), 401

    blacklist.insert_one({"token": token})
    return jsonify({"message": "Logged out successfully"}), 200

@app.route('/api/auth/confirm/<user_id>', methods=['POST'])
def confirm_user(user_id):
    db = get_db()

    # Convert id to ObjectID
    try:
        obj_user_id = ObjectId(user_id)
    except Exception:
        return jsonify({"error": "invalid user ID format"}), 400

    user = db.users.find_one({"_id": obj_user_id}, {"hashed_password": 0})
    if not user:
        return jsonify({"error": "user not found"}), 404

    if user['is_confirmed']:
        return jsonify({"error": "account is already confirmed"}), 400

    # Update user in DB to confirmed
    db.users.update_one(
        {"_id": obj_user_id},
        {"$set": {"is_confirmed": True}}
    )

    return jsonify({
        "user_id": str(obj_user_id),
        "message": "user account confirmed successfully"
    }), 200

@app.route('/api/user/<user_id>', methods=['GET'])
def get_user(user_id):
    db = get_db()

    # Extract token from Authorization Header
    auth_header = request.headers.get('Authorization')
    if auth_header:
        token = auth_header.split(" ")[1]
    else:
        return jsonify({"error": "token is missing"}), 401

    # Verify token
    if verify_token(token, SECRET_KEY) is None:
        return jsonify({"error": "invalid token"}), 401

    # check if token is blacklisted
    if blacklist.find_one({"token": token}) is not None:
        return jsonify({"error": "invalid token"}), 401

    # Convert id to ObjectID
    try:
        obj_user_id = ObjectId(user_id)
    except Exception:
        return jsonify({"error": "invalid user ID format"}), 400

    # Search DB for user
    found_user = db.users.find_one({"_id": obj_user_id}, {"hashed_password": 0})
    if not found_user:
        return jsonify({"error": "user not found"}), 404

    found_user['_id'] = str(found_user['_id'])

    return jsonify(found_user), 200

@app.route('/api/classroom', methods=['POST'])
def create_classroom():
    db = get_db()

    # Extract token from Authorization Header
    auth_header = request.headers.get('Authorization')
    if auth_header:
        token = auth_header.split(" ")[1]
    else:
        return jsonify({"error": "token is missing"}), 401

    payload = verify_token(token, SECRET_KEY)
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

@app.route('/api/classroom/<classroom_id>', methods=['GET'])
def get_classroom(classroom_id):
    db = get_db()

    # Extract token and verify
    auth_header = request.headers.get('Authorization')
    if not auth_header:
        return jsonify({"error": "token is missing"}), 401

    token = auth_header.split(" ")[1]
    payload = verify_token(token, SECRET_KEY)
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

@app.route('/api/classroom/<classroom_id>', methods=['PUT'])
def update_classroom(classroom_id):
    db = get_db()

    # Extract token and verify
    auth_header = request.headers.get('Authorization')
    if not auth_header:
        return jsonify({"error": "token is missing"}), 401

    token = auth_header.split(" ")[1]
    payload = verify_token(token, SECRET_KEY)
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

@app.route('/api/classroom/<classroom_id>', methods=['DELETE'])
def delete_classroom(classroom_id):
    db = get_db()

    # Extract token and verify
    auth_header = request.headers.get('Authorization')
    if not auth_header:
        return jsonify({"error": "token is missing"}), 401

    token = auth_header.split(" ")[1]
    payload = verify_token(token, SECRET_KEY)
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

@app.route('/api/tutorial/<tutorial_id>/content/<content_id>/response', methods=['POST'])
def insert_response(tutorial_id, content_id):
    db = get_db()
    response_data = request.json or {}  # Use empty dict if no data
    next_id = None

    # Extract token from Authorization Header
    auth_header = request.headers.get('Authorization')
    if auth_header:
        token = auth_header.split(" ")[1]
    else:
        return jsonify({"error": "token is missing"}), 401

    # Verify token
    payload = verify_token(token, SECRET_KEY)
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
    # TODO: Determine for hot spot and drag and drop questions as well 

    # Get pathway and determine next question
    path = content.get("adaptive_pathway")
    is_max_attempt = response_data.get("attempt") >= (path.get("max_attempts") or 1)
    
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

@app.route('/api/classrooms/<classroom_id>/tutorials', methods=['POST'])
def create_tutorial(classroom_id):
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

    db = get_db()
    response_data = request.json or {}  # Use empty dict if no data
    next_id = None

    # Extract token from Authorization Header
    auth_header = request.headers.get('Authorization')
    if auth_header:
        token = auth_header.split(" ")[1]
    else:
        return jsonify({"error": "token is missing"}), 401

    # Verify token
    payload = verify_token(token, SECRET_KEY)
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

@app.route('/api/classrooms/<classroom_id>/tutorials', methods=['GET'])
def get_classroom_tutorials(classroom_id):
    """
    Retrieves data from all tutorials within a classroom
    
    Input:
        - classroom_id (str): ID of the classroom
    
    Output:
        - Successful: 200 with a list of tutorials
        - Unsuccessful: 400, 401, 404
    """

    db = get_db()
    auth_header = request.headers.get('Authorization')
    if auth_header:
        token = auth_header.split(" ")[1]
    else:
        return jsonify({"error": "token is missing"}), 401

    payload = verify_token(token, SECRET_KEY)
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

@app.route('/api/tutorial/<tutorial_id>/content', methods=['POST'])
def add_content(tutorial_id):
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

    db = get_db()
    content_data = request.json

    # extract token from authorisation header
    auth_header = request.headers.get('Authorization')
    if auth_header:
        token = auth_header.split(" ")[1]
    else:
        return jsonify({"error": "token is missing"}), 401

    # verify token
    payload = verify_token(token, SECRET_KEY)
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


@app.route('/api/tutorial/<tutorial_id>/content', methods=['GET'])
def get_content(tutorial_id):
    """
    Retrieves all content for a tutorial, sorted based on ID

    Input:
        - tutorial_id (str): ID of the tutorial

    Output:
        - Successful: 200 with a list of sorted content
        - Unsuccessful: 400, 401, 404
    """

    db = get_db()

    # Extract token
    auth_header = request.headers.get('Authorization')
    if auth_header:
        token = auth_header.split(" ")[1]
    else:
        return jsonify({"error": "token is missing"}), 401

    # Verify token
    payload = verify_token(token, SECRET_KEY)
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

@app.route('/api/tutorials/<tutorial_id>', methods=['GET'])
def get_tutorial(tutorial_id):
    """
    Retrieves details of a tutorial by its ID
    
    Input:
        - tutorial_id (str): ID of the tutorial
    
    Output:
        - Successful: 200 with tutorial details
        - Unsuccessful: 400, 401, 404
    """

    db = get_db()

    # Extract token and verify
    auth_header = request.headers.get('Authorization')
    if not auth_header:
        return jsonify({"error": "token is missing"}), 401

    token = auth_header.split(" ")[1]
    payload = verify_token(token, SECRET_KEY)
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

    # Convert ObjectId to string
    tutorial['_id'] = str(tutorial['_id'])

    return jsonify(tutorial), 200

@app.route('/api/tutorials/<tutorial_id>', methods=['PUT'])
def update_tutorial(tutorial_id):
    """
    Updates details of a tutorial by its ID.
    
    Input:
        - tutorial_id (str): ID of the tutorial
        - Request body with fields to update
    
    Output:
        - Successful: 200 with a success message
        - Unsuccessful: 400, 401, 404
    """

    db = get_db()

    # Extract token and verify
    auth_header = request.headers.get('Authorization')
    if not auth_header:
        return jsonify({"error": "token is missing"}), 401

    token = auth_header.split(" ")[1]
    payload = verify_token(token, SECRET_KEY)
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

@app.route('/api/tutorial/<tutorial_id>/content/response', methods=["GET"])
def get_response(tutorial_id):
    db = get_db()

    # Extract token from Authorization Header
    auth_header = request.headers.get('Authorization')
    if auth_header:
        token = auth_header.split(" ")[1]
    else:
        return jsonify({"error": "token is missing"}), 401

    # verify token
    payload = verify_token(token, SECRET_KEY)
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

        if response:
            # convert from ObjectId to string
            response["_id"] = str(response["_id"])
            response["user_id"] = str(response["user_id"])
            response["tutorial_id"] = str(response["tutorial_id"])
            response["content_id"] = str(response["content_id"])
        else:
            response = None

        responses.append(response)

    # combine two lists to get a dictionary of responses
    responses_dict = dict(zip(content_ids, responses))

    return jsonify(responses_dict), 200

@app.route('/api/tutorials/<tutorial_id>', methods=['DELETE'])
def delete_tutorial(tutorial_id):
    """
    Deletes a tutorial and its associated content by its ID
    
    Input:
        - tutorial_id (str): ID of the tutorial
    
    Output:
        - Successful: 200 with a success message
        - Unsuccessful: 400, 401, 404, 500
    """

    db = get_db()

    # Extract token and verify
    auth_header = request.headers.get('Authorization')
    if not auth_header:
        return jsonify({"error": "token is missing"}), 401

    token = auth_header.split(" ")[1]
    payload = verify_token(token, SECRET_KEY)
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

@app.route('/api/tutorial/<tutorial_id>/content/<content_id>', methods=['PUT'])
def update_content(tutorial_id, content_id):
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

    db = get_db()
    content_data = request.json

    auth_header = request.headers.get('Authorization')
    if auth_header:
        token = auth_header.split(" ")[1]
    else:
        return jsonify({"error": "token is missing"}), 401

    payload = verify_token(token, SECRET_KEY)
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

@app.route('/api/tutorial/<tutorial_id>/content/<content_id>', methods=['DELETE'])
def delete_content(tutorial_id, content_id):
    """
    Deletes a content item from a tutorial

    Input:
        - tutorial_id (str): ID of the tutorial
        - content_id (str): ID of the content item

    Output:
        - Successful: 200 with a success message
        - Unsuccessful: 400, 401, 404, 500
    """

    db = get_db()

    # Extract token
    auth_header = request.headers.get('Authorization')
    if auth_header:
        token = auth_header.split(" ")[1]
    else:
        return jsonify({"error": "token is missing"}), 401

    # Verify token
    payload = verify_token(token, SECRET_KEY)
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

@app.route('/api/tutorial/<tutorial_id>/content/<content_id>', methods=['POST'])
def save_progresss(tutorial_id, content_id):
    db = get_db()
    progress_data = request.json

    # Extract token and verify
    auth_header = request.headers.get('Authorization')
    if not auth_header:
        return jsonify({"error": "token is missing"}), 401

    token = auth_header.split(" ")[1]
    payload = verify_token(token, SECRET_KEY)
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


@app.route('/api/tutorial/<tutorial_id>/content/<content_id>', methods=['GET'])
def get_tutorial_content(tutorial_id, content_id):
    """
    Retrieves a content item within a tutorial by its ID

    Input:
        - tutorial_id (str): ID of the tutorial
        - content_id (str): ID of the content item

    Output:
        - Successful: 200 with content details
        - Unsuccessful: 400, 401, 404
    """

    db = get_db()

    auth_header = request.headers.get('Authorization')
    if auth_header:
        token = auth_header.split(" ")[1]
    else:
        return jsonify({"error": "token is missing"}), 401

    payload = verify_token(token, SECRET_KEY)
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

@app.route('/api/tutorial/<tutorial_id>/duplicate', methods=['POST'])
def duplicate_tutorial(tutorial_id):
    db = get_db()
    classroom_id = request.json.get("classroom_id")

    # Extract and verify the authorization token
    auth_header = request.headers.get('Authorization')
    if auth_header:
        token = auth_header.split(" ")[1]
    else:
        return jsonify({"error": "token is missing"}), 401

    payload = verify_token(token, SECRET_KEY)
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

@app.route('/api/classroom/<classroom_id>/tutorial/<tutorial_id>/data', methods=['GET'])
def get_tutorial_responses(classroom_id, tutorial_id):
    db = get_db()
    view = request.args.get("view")

    # Grab token from authorisation header
    auth_header = request.headers.get('Authorization')
    if auth_header:
        token = auth_header.split(" ")[1]
    else:
        return jsonify({"error": "token is missing"}), 401

    # verify token
    payload = verify_token(token, SECRET_KEY)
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

if __name__ == "__main__":
    app.run(port=4000, debug=True)
