from flask import Flask, jsonify, request
from flask_cors import CORS
from pymongo import MongoClient
from dotenv import load_dotenv
from helpers import hash_password, verify_password, generate_secret_key, create_token, verify_token
import os


#---------------------------------------------------------------------------------#
#----------------------------------- APP SETUP -----------------------------------# 
#---------------------------------------------------------------------------------#

app = Flask(__name__)
CORS(app)

uri = "mongodb+srv://jacky248199911:iV6Dpj9sm68AQsZy@adaptive-tutorials-clus.zsgje.mongodb.net/?retryWrites=true&w=majority&appName=adaptive-tutorials-cluster"
client = MongoClient(uri)
generate_secret_key()
load_dotenv()
SECRET_KEY = os.getenv('SECRET_KEY')

def get_db():
    if app.config.get('TESTING'):
        return client['test_db']
    return client['catalyst']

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
        "tokens": []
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
    
    token = create_token(str(valid_user.get("_id")), SECRET_KEY)

    return jsonify({
        "token": token,
        "message": "user login successful"
    }), 200

@app.route('/api/users/<user_id>/classrooms', methods=['GET'])
def get_user_classrooms(user_id):
    db = get_db()

    user = db.users.find_one({'_id': str(user_id)})

    if not user:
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
    data = request.json
    token = data.get('token')
    join_code = data.get('join_code')

    if not token:
        return jsonify({"error": "token is missing"}), 400
    
    if not join_code:
        return jsonify({"error": "join_code is missing"}), 400

    payload = verify_token(token, SECRET_KEY)
    if payload is None:
        return jsonify({"error": "invalid token"}), 401
    
    user_id = payload.get('user_id')

    classroom = db.classrooms.find_one({'join_code': join_code})
    if classroom:
        db.classrooms.update_one( {'$addToSet': {'students': user_id}})

        user = db.users.find_one({'_id': user_id})
        response = {'message': f"{user['name']} joined classroom {classroom['name']} successfully."}

    return jsonify(response)

@app.route('/api/classrooms/remove_users/<classroom_id>', methods=['DELETE'])
def remove_users(classroom_id):
    db = get_db()
    data = request.json
    user_ids = data.get('user_ids', [])
    invalid_ids = []
    removed_ids = []

    classroom = db.classrooms.find_one({'_id': str(classroom_id)})

    if not classroom:
        return jsonify({"error": "Classroom not found"}), 404

    for user_id in user_ids:
        user = db.users.find_one({'_id': str(user_id)})
        if not user:
            invalid_ids.append(user_id)
        else:
            if user_id in classroom['educators']:
                if len(classroom['educators']) <= 1:
                    return jsonify({"error": f"Cannot remove educator {user_id}, they are the only educator in the classroom."}), 400
                else:
                    db.classrooms.update_one(
                        {'_id': str(classroom_id)},
                        {'$pull': {'educators': user_id}}
                    )
            else:
                db.classrooms.update_one(
                    {'_id': str(classroom_id)},
                    {'$pull': {'students': user_id}},
                )
                removed_ids.append(user_id)

    if invalid_ids:
        return jsonify({"error": f"Invalid user IDs: {invalid_ids}"}), 400

    return jsonify({"message": f"Users {removed_ids} removed successfully"}), 200

if __name__ == "__main__":
    app.run(debug=True)