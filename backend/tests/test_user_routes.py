import pytest
from server import SECRET_KEY
from functions.helpers import create_token 

register_data = {
    "name": "John Doe",
    "email": "z1234567@ad.unsw.edu.au",
    "z_id": 1234567,
    "role": "student",
    "password": "password123"
}

login_data = {
    "email": "z1234567@ad.unsw.edu.au",
    "password": "password123"
}

class TestUserRegistration:
    def test_register_success(self, client):
        response = client.post('/api/auth/register', json=register_data)
        assert response.status_code == 201
        assert response.get_json()["message"] == "user registered successfully" 

    def test_register_user_exists(self, client):
        client.post('/api/auth/register', json=register_data)
        response = client.post('/api/auth/register', json=register_data)

        assert response.status_code == 400
        assert response.get_json()["error"] == "user is already registered" 

    def test_register_missing_request_body(self, client):
        response = client.post('/api/auth/register', json={})

        assert response.status_code == 400
        assert response.get_json()["error"] == "no data provided"

    def test_register_missing_required_fields(self, client):
        missing_register_data = {
            "name": "John Doe",
            "email": "z1234567@ad.unsw.edu.au",
            "z_id": 1234567,
            "password": "password123"
        }
        response = client.post('/api/auth/register', json=missing_register_data)

        assert response.status_code == 400
        assert response.get_json()["error"] == "missing required fields"

class TestUserLogin:
    def test_login_successful(self, client):
        register_response = client.post('/api/auth/register', json=register_data)
        expected_id = register_response.get_json()["user_id"]

        client.post(f'/api/auth/confirm/{expected_id}')
        login_response = client.post('/api/auth/login', json=login_data)

        assert login_response.status_code == 200
        assert login_response.get_json()["user_id"] == expected_id
        assert login_response.get_json()["message"] == "user login successful"
        assert "token" in login_response.get_json()
    
    def test_login_missing_request_body(self, client):
        register_response = client.post('/api/auth/register', json=register_data)
        user_id = register_response.get_json()["user_id"]

        client.post(f'/api/auth/confirm/{user_id}')

        response = client.post('/api/auth/login', json={})

        assert response.status_code == 400
        assert response.get_json()["error"] == "no data provided"

    def test_login_missing_required_fields(self, client):
        register_response = client.post('/api/auth/register', json=register_data)
        user_id = register_response.get_json()["user_id"]

        client.post(f'/api/auth/confirm/{user_id}')

        missing_login_data = {
            "email": "z1234567@ad.unsw.edu.au",
        }
        response = client.post('/api/auth/login', json=missing_login_data)

        assert response.status_code == 400
        assert response.get_json()["error"] == "missing required fields"

    def test_login_invalid_email(self, client):
        register_response = client.post('/api/auth/register', json=register_data)
        user_id = register_response.get_json()["user_id"]

        client.post(f'/api/auth/confirm/{user_id}')

        login_data = {
            "email": "z9876543@ad.unsw.edu.au",
            "password": "password123"
        }
        response = client.post('/api/auth/login', json=login_data)

        assert response.status_code == 401
        assert response.get_json()["error"] == "invalid email or password"

    def test_login_invalid_password(self, client):
        register_response = client.post('/api/auth/register', json=register_data)
        user_id = register_response.get_json()["user_id"]

        client.post(f'/api/auth/confirm/{user_id}')

        login_data = {
            "email": "z1234567@ad.unsw.edu.au",
            "password": "Password123"
        }
        response = client.post('/api/auth/login', json=login_data)

        assert response.status_code == 401
        assert response.get_json()["error"] == "invalid email or password"

class TestUserLogout:
    def test_user_logout_success(self, client):
        register_response = client.post('/api/auth/register', json=register_data)
        user_id = register_response.get_json()["user_id"]

        client.post(f'/api/auth/confirm/{user_id}')

        login_response = client.post('/api/auth/login', json=login_data)
        token = login_response.get_json()['token']

        logout = client.post('/api/auth/logout', headers={'Authorization': f'Bearer {token}'})
        assert logout.status_code == 200
        assert logout.get_json()['message'] == "Logged out successfully"


    def test_cannot_use_blacklisted_token(self, client):
        register_response = client.post('/api/auth/register', json=register_data)
        user_id = register_response.get_json()["user_id"]

        client.post(f'/api/auth/confirm/{user_id}')
        login_response = client.post('/api/auth/login', json=login_data)
        user_id = login_response.get_json()['user_id']
        token = login_response.get_json()['token']

        getuser_success = client.get(f'/api/user/{user_id}', headers={'Authorization': f'Bearer {token}'})
        assert getuser_success.status_code == 200

        client.post('/api/auth/logout', headers={'Authorization': f'Bearer {token}'})

        classroom_request_body = {
            "name": "Introduction to Chemistry",
            "course_code": "CHEM1234",
            "term": "24T3",
            "colour": "A3D8E6"
        }

        getuser_denied = client.get(f'/api/user/{user_id}', headers={'Authorization': f'Bearer {token}'})
        assert getuser_denied.status_code == 401
        
        create_classroom_denied = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_request_body)
        assert create_classroom_denied.status_code == 401
    
class TestGetUser:
    def test_get_user_success(self, client):
        register_response = client.post('/api/auth/register', json=register_data)
        user_id = register_response.get_json()["user_id"]

        client.post(f'/api/auth/confirm/{user_id}')
        login_response = client.post('/api/auth/login', json=login_data)
        user_id = login_response.get_json()['user_id']
        token = login_response.get_json()['token']

        res = client.get(f'/api/user/{user_id}', headers={'Authorization': f'Bearer {token}'})

        assert res.status_code == 200
        assert res.get_json()['_id'] == user_id
        assert res.get_json()['name'] == 'John Doe'
        assert res.get_json()['email'] == 'z1234567@ad.unsw.edu.au'
        assert res.get_json()['z_id'] == 1234567
        assert res.get_json()['role'] == 'student'
        
    def test_get_user_token_missing(self, client):
        register_response = client.post('/api/auth/register', json=register_data)
        user_id = register_response.get_json()["user_id"]

        client.post(f'/api/auth/confirm/{user_id}')
        login_response = client.post('/api/auth/login', json=login_data)
        user_id = login_response.get_json()['user_id']
        token = login_response.get_json()['token']

        res = client.get(f'/api/user/{user_id}')

        assert res.status_code == 401
        assert res.get_json()["error"] == "token is missing"
    
    def test_get_user_invalid_token(self, client):
        register_response = client.post('/api/auth/register', json=register_data)
        user_id = register_response.get_json()["user_id"]

        client.post(f'/api/auth/confirm/{user_id}')
        login_response = client.post('/api/auth/login', json=login_data)
        user_id = login_response.get_json()['user_id']
        invalid_token = login_response.get_json()['token'] + 'invalid'

        res = client.get(f'/api/user/{user_id}', headers={'Authorization': f'Bearer {invalid_token}'})

        assert res.status_code == 401
        assert res.get_json()["error"] == "invalid token"

    def test_get_user_token_expired(self, client):
        register_response = client.post('/api/auth/register', json=register_data)
        user_id = register_response.get_json()["user_id"]

        client.post(f'/api/auth/confirm/{user_id}')
        login_response = client.post('/api/auth/login', json=login_data)

        user_id = login_response.get_json()['user_id']
        expired_token = create_token(user_id, SECRET_KEY, -1)

        res = client.get(f'/api/user/{user_id}', headers={'Authorization': f'Bearer {expired_token}'})

        assert res.status_code == 401
        assert res.get_json()["error"] == "invalid token"

    
    def test_get_user_invalid_id_format(self, client):
        register_response = client.post('/api/auth/register', json=register_data)
        user_id = register_response.get_json()["user_id"]

        client.post(f'/api/auth/confirm/{user_id}')
        login_response = client.post('/api/auth/login', json=login_data)
        
        invalid_user_id = 'z1234567'
        token = login_response.get_json()['token']
        
        res = client.get(f'/api/user/{invalid_user_id}', headers={'Authorization': f'Bearer {token}'})

        assert res.status_code == 400
        assert res.get_json()["error"] == "invalid user ID format"

    def test_get_user_not_found(self, client):
        register_response = client.post('/api/auth/register', json=register_data)
        user_id = register_response.get_json()["user_id"]

        client.post(f'/api/auth/confirm/{user_id}')
        login_response = client.post('/api/auth/login', json=login_data)
        
        nonexistent_user = ''.join(reversed(login_response.get_json()['user_id'])) # reverse the id
        token = login_response.get_json()['token']
        
        res = client.get(f'/api/user/{nonexistent_user}', headers={'Authorization': f'Bearer {token}'})

        assert res.status_code == 404
        assert res.get_json()["error"] == "user not found"

class TestUserConfirm:
    def test_user_confirmed_success(self, client):
        register_res = client.post('/api/auth/register', json=register_data)
        user_id = register_res.get_json()["user_id"]

        confirm_res = client.post(f'/api/auth/confirm/{user_id}')
        assert confirm_res.status_code == 200
        assert confirm_res.get_json()["message"] == "user account confirmed successfully"

        login_res = client.post('/api/auth/login', json=login_data)
        assert login_res.status_code == 200

    def test_cannot_login_without_confirmation(self, client):
        register_res = client.post('/api/auth/register', json=register_data)
        user_id = register_res.get_json()["user_id"]

        login_res = client.post('/api/auth/login', json=login_data)
        assert login_res.status_code == 403
        assert login_res.get_json()["error"] == "account has not yet been confirmed"

    def test_user_already_confirmed(self, client):
        register_res = client.post('/api/auth/register', json=register_data)
        user_id = register_res.get_json()["user_id"]

        confirm_res = client.post(f'/api/auth/confirm/{user_id}')
        assert confirm_res.status_code == 200
        assert confirm_res.get_json()["message"] == "user account confirmed successfully"

        confirm_res2 = client.post(f'/api/auth/confirm/{user_id}')
        assert confirm_res2.status_code == 400
        assert confirm_res2.get_json()["error"] == "account is already confirmed"

    def test_invalid_id_format(self, client):
        register_res = client.post('/api/auth/register', json=register_data)
        user_id = register_res.get_json()["user_id"] + "1"

        confirm_res = client.post(f'/api/auth/confirm/{user_id}')
        assert confirm_res.status_code == 400
        assert confirm_res.get_json()["error"] == "invalid user ID format"

    def test_user_not_found(self, client):
        register_res = client.post('/api/auth/register', json=register_data)
        user_id = register_res.get_json()["user_id"]
        invalid_user_id = ''.join(reversed(user_id))

        confirm_res = client.post(f'/api/auth/confirm/{invalid_user_id}')
        assert confirm_res.status_code == 404
        assert confirm_res.get_json()["error"] == "user not found"


