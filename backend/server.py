from flask import Flask, jsonify, request
from flask_cors import CORS
from pymongo import MongoClient

app = Flask(__name__)
CORS(app)

uri = "mongodb+srv://jacky248199911:iV6Dpj9sm68AQsZy@adaptive-tutorials-clus.zsgje.mongodb.net/?retryWrites=true&w=majority&appName=adaptive-tutorials-cluster"
client = MongoClient(uri)

# Function to return different database depending on environment 
def get_db():
    if app.config.get('TESTING'):
        return client['test_db']
    return client['catalyst']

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

# TODO: Add actual routes 

if __name__ == "__main__":
    app.run(debug=True)