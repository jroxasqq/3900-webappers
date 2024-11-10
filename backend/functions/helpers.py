import os 
import secrets 
import bcrypt
import datetime
import jwt
import string
import random
from flask import request, jsonify

# Hash a password
def hash_password(password):
    salt = bcrypt.gensalt()
    hashed_password = bcrypt.hashpw(password.encode('utf-8'), salt)
    return hashed_password

# Verify password
def verify_password(provided_password, hashed_password):
    return bcrypt.checkpw(provided_password.encode('utf-8'), hashed_password)

# generating secret key to be used to create and verify tokens 
def generate_secret_key():
    secret_key = secrets.token_hex(32)

    if not os.path.exists('.env'):
        with open('.env', 'w') as f:
            f.write(f'SECRET_KEY={secret_key}\n')
    else:
        with open('.env', 'a') as f:
            if 'SECRET_KEY' not in open('.env').read():
                f.write(f'SECRET_KEY={secret_key}\n')

# create JWT token
def create_token(user_id, secret_key, time_to_expire=3600):
    expiration_time = datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(seconds=time_to_expire) # expires after 1 day (can change)

    payload = {
        "user_id": user_id,
        "exp": expiration_time
    }

    token = jwt.encode(payload, secret_key, algorithm="HS256")

    return token

# verify JWT token
def verify_token(token, secret_key):
    try:
        payload = jwt.decode(token, secret_key, algorithms=["HS256"])
        return payload
    except jwt.ExpiredSignatureError:
        return None # token has expired
    except jwt.InvalidTokenError:
        return None # invalid token

def generate_join_code():
    characters = string.ascii_uppercase + string.digits
    return ''.join(random.choices(characters, k=6))

def replace_id(obj, target_id):
    if obj.get("type") == "individual answers":
        for key, value in obj.get("pathways").items():
            if value == target_id:
                obj["pathways"][key] = None
    elif obj.get("type") == "right and wrong":
        if obj.get("on_incorrect") == target_id:
            obj["on_incorrect"] = None
        elif obj.get("on_correct") == target_id:
            obj["on_correct"] = None
    elif obj.get("type") is None:
        if obj.get("on_next") == target_id:
            obj["on_next"] = None

def authorise_request(secret_key, blacklist):
    # Extract token from Authorisation Header
    auth_header = request.headers.get('Authorization')
    if not auth_header:
        return jsonify({"error": "token is missing"}), 401
    
    token = auth_header.split(" ")[1]

    # verify token
    payload = verify_token(token, secret_key)
    if payload is None:
        return jsonify({"error": "invalid token"}), 401

    # check if token is blacklisted
    if blacklist.find_one({"token": token}) is not None:
        return jsonify({"error": "invalid token"}), 401
    
    return payload


        