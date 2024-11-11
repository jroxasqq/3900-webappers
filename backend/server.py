from flask import Flask
from flask_cors import CORS
from pymongo import MongoClient
from dotenv import load_dotenv
from functions.helpers import generate_secret_key
import functions.user_functions as u 
import functions.classroom_functions as c 
import functions.tutorial_functions as t
import functions.response_functions as r
import functions.content_functions as co
import functions.data_functions as d
import os


#---------------------------------------------------------------------------------#
#----------------------------------- APP SETUP -----------------------------------#
#---------------------------------------------------------------------------------#

app = Flask(__name__)
CORS(app)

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

#-------------------------------------------------------------------------------------#
#------------------------------------ USER ROUTES ------------------------------------#
#-------------------------------------------------------------------------------------#

@app.route('/api/auth/register', methods=['POST'])
def register():
    return u.register_user(get_db())

@app.route('/api/auth/login', methods=['POST'])
def login():
    return u.user_login(get_db(), SECRET_KEY)

@app.route('/api/auth/logout', methods=['POST'])
def user_logout():
    return u.user_logout(SECRET_KEY, blacklist)

@app.route('/api/auth/confirm/<user_id>', methods=['POST'])
def confirm_user(user_id):
    return u.confirm_user(user_id, get_db())

@app.route('/api/user/<user_id>', methods=['GET'])
def get_user(user_id):
    return u.get_user(get_db(), user_id, blacklist, SECRET_KEY)

#--------------------------------------------------------------------------------------#
#------------------------------------ CLASS ROUTES ------------------------------------#
#--------------------------------------------------------------------------------------#

@app.route('/api/users/<user_id>/classrooms', methods=['GET'])
def get_classrooms(user_id):
    return c.get_user_classrooms(user_id, get_db(), SECRET_KEY, blacklist)

@app.route('/api/classrooms/join', methods=['PUT'])
def join_classroom():
    return c.join_classroom(get_db(), SECRET_KEY, blacklist)

@app.route('/api/classrooms/remove_users/<classroom_id>', methods=['DELETE'])
def remove_users(classroom_id):
    return c.remove_users(get_db(), classroom_id, SECRET_KEY, blacklist)

@app.route('/api/classroom', methods=['POST'])
def create_classroom():
    return c.create_classroom(get_db(), blacklist, SECRET_KEY)

@app.route('/api/classroom/<classroom_id>', methods=['GET'])
def get_classroom(classroom_id):
    return c.get_classroom(get_db(), classroom_id, SECRET_KEY, blacklist)

@app.route('/api/classroom/<classroom_id>', methods=['PUT'])
def update_classroom(classroom_id):
    return c.update_classroom(get_db(), classroom_id, SECRET_KEY, blacklist)

@app.route('/api/classroom/<classroom_id>', methods=['DELETE'])
def delete_classroom(classroom_id):
    return c.delete_classroom(get_db(), classroom_id, SECRET_KEY, blacklist)

#-----------------------------------------------------------------------------------------#
#------------------------------------ TUTORIAL ROUTES ------------------------------------#
#-----------------------------------------------------------------------------------------#

@app.route('/api/classrooms/<classroom_id>/tutorials', methods=['POST'])
def create_tutorial(classroom_id):
    return t.create_tutorial(get_db(), classroom_id, SECRET_KEY, blacklist)

@app.route('/api/classrooms/<classroom_id>/tutorials', methods=['GET'])
def get_classroom_tutorials(classroom_id): 
    return t.get_classroom_tutorials(get_db(), classroom_id, SECRET_KEY, blacklist)

@app.route('/api/tutorials/<tutorial_id>', methods=['GET'])
def get_tutorial(tutorial_id):
    return t.get_tutorial(get_db(), tutorial_id, SECRET_KEY, blacklist)

@app.route('/api/tutorials/<tutorial_id>', methods=['PUT'])
def update_tutorial(tutorial_id):
    return t.update_tutorial(get_db(), tutorial_id, SECRET_KEY, blacklist)

@app.route('/api/tutorials/<tutorial_id>', methods=['DELETE'])
def delete_tutorial(tutorial_id):
    return t.delete_tutorial(get_db(), tutorial_id, SECRET_KEY, blacklist)

@app.route('/api/tutorial/<tutorial_id>/content/<content_id>', methods=['POST'])
def save_progress(tutorial_id, content_id):
    return t.save_progress(get_db(), tutorial_id, content_id, SECRET_KEY, blacklist)

@app.route('/api/tutorial/<tutorial_id>/duplicate', methods=['POST'])
def duplicate_tutorial(tutorial_id):
    return t.duplicate_tutorial(get_db(), tutorial_id, SECRET_KEY, blacklist)

#----------------------------------------------------------------------------------------#
#------------------------------------ CONTENT ROUTES ------------------------------------#
#----------------------------------------------------------------------------------------#

@app.route('/api/tutorial/<tutorial_id>/content', methods=['POST'])
def add_content(tutorial_id):
    return co.add_content(get_db(), tutorial_id, SECRET_KEY, blacklist)

@app.route('/api/tutorial/<tutorial_id>/content', methods=['GET'])
def get_content(tutorial_id):
    return co.get_content(get_db(), tutorial_id, SECRET_KEY, blacklist)

@app.route('/api/tutorial/<tutorial_id>/content/<content_id>', methods=['PUT'])
def update_content(tutorial_id, content_id):
    return co.update_content(get_db(), tutorial_id, content_id, SECRET_KEY, blacklist)

@app.route('/api/tutorial/<tutorial_id>/content/<content_id>', methods=['DELETE'])
def delete_content(tutorial_id, content_id):
    return co.delete_content(get_db(), tutorial_id, content_id, SECRET_KEY, blacklist)

@app.route('/api/tutorial/<tutorial_id>/content/<content_id>', methods=['GET'])
def get_tutorial_content(tutorial_id, content_id):
    return co.get_tutorial_content(get_db(), tutorial_id, content_id, SECRET_KEY, blacklist)

#-----------------------------------------------------------------------------------------#
#------------------------------------ RESPONSE ROUTES ------------------------------------#
#-----------------------------------------------------------------------------------------#

@app.route('/api/tutorial/<tutorial_id>/content/<content_id>/response', methods=['POST'])
def insert_response(tutorial_id, content_id):
    return r.insert_response(get_db(), tutorial_id, content_id, SECRET_KEY, blacklist)

@app.route('/api/tutorial/<tutorial_id>/content/response', methods=["GET"])
def get_response(tutorial_id):
    return r.get_response(get_db(), tutorial_id, SECRET_KEY, blacklist)

@app.route('/api/tutorial/<tutorial_id>/content/progress', methods=["GET"])
def get_ordered_content(tutorial_id):
    return r.get_ordered_content(get_db(), tutorial_id, SECRET_KEY, blacklist)

@app.route('/api/tutorial/<tutorial_id>/content/response/<student_id>', methods=["GET"])
def get_student_response(tutorial_id, student_id):
    return r.get_student_response(get_db(), tutorial_id, student_id, SECRET_KEY, blacklist)

#-------------------------------------------------------------------------------------#
#------------------------------------ DATA ROUTES ------------------------------------#
#-------------------------------------------------------------------------------------#

@app.route('/api/classroom/<classroom_id>/tutorial/<tutorial_id>/data', methods=['GET'])
def get_tutorial_data(classroom_id, tutorial_id):
    return d.get_tutorial_data(get_db(), classroom_id, tutorial_id, SECRET_KEY, blacklist)

if __name__ == "__main__":
    app.run(host='0.0.0.0', port=4000, debug=True)
