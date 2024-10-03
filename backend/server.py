from flask import Flask, jsonify, request
from flask_cors import CORS
from pymongo import MongoClient
import bcrypt

app = Flask(__name__)
CORS(app)

uri = "mongodb+srv://jacky248199911:iV6Dpj9sm68AQsZy@adaptive-tutorials-clus.zsgje.mongodb.net/?retryWrites=true&w=majority&appName=adaptive-tutorials-cluster"
client = MongoClient(uri)

# Function to return different database depending on environment 
def get_db():
    if app.config.get('TESTING'):
        return client['test_db']
    return client['catalyst']

# Hash a password
def hash_password(password):
    salt = bcrypt.gensalt()
    hashed_password = bcrypt.hashpw(password.encode('utf-8'), salt)
    return hashed_password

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



    

    

    

    
    
    




if __name__ == "__main__":
    app.run(debug=True)