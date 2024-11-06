# from server import get_db
from flask import jsonify, request
from bson import ObjectId
from functions.helpers import hash_password, verify_password, verify_token, create_token


def register_user(db):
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

def user_login(db, secret_key):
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

    token = create_token(str(valid_user.get("_id")), secret_key)

    return jsonify({
        "user_id": str(valid_user.get('_id')),
        "token": token,
        "message": "user login successful",
        "role": valid_user.get("role"),
    }), 200

def confirm_user(user_id, db):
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

def user_logout(secret_key, blacklist):
    # Extract token from Authorization Header
    auth_header = request.headers.get('Authorization')
    if auth_header:
        token = auth_header.split(" ")[1]
    else:
        return jsonify({"error": "token is missing"}), 401

    # check if valid is invalid
    if verify_token(token, secret_key) is None:
        return jsonify({"error": "invalid token"}), 401

    # check if token is blacklisted
    if blacklist.find_one({"token": token}) is not None:
        return jsonify({"error": "invalid token"}), 401

    blacklist.insert_one({"token": token})
    return jsonify({"message": "Logged out successfully"}), 200

def get_user(db, user_id, blacklist, secret_key):
    # Extract token from Authorization Header
    auth_header = request.headers.get('Authorization')
    if auth_header:
        token = auth_header.split(" ")[1]
    else:
        return jsonify({"error": "token is missing"}), 401

    # Verify token
    if verify_token(token, secret_key) is None:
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