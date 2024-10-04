import pytest 

class TestUserRegistration:
    def test_register_success(self, client):
        request_body = {
            "name": "John Doe",
            "email": "z1234567@ad.unsw.edu.au",
            "z_id": 1234567,
            "role": "student",
            "password": "password123"
        }
        response = client.post('/api/auth/register', json=request_body)
        assert response.status_code == 201
        assert response.get_json()["message"] == "user registered successfully" 

    def test_register_user_exists(self, client):
        request_body = {
            "name": "John Doe",
            "email": "z1234567@ad.unsw.edu.au",
            "z_id": 1234567,
            "role": "educator",
            "password": "password123"
        }
        client.post('/api/auth/register', json=request_body)
        response = client.post('/api/auth/register', json=request_body)

        assert response.status_code == 400
        assert response.get_json()["error"] == "user is already registered" 

    def test_register_missing_request_body(self, client):
        response = client.post('/api/auth/register', json={})

        assert response.status_code == 400
        assert response.get_json()["error"] == "no data provided"

    def test_register_missing_required_fields(self, client):
        request_body = {
            "name": "John Doe",
            "email": "z1234567@ad.unsw.edu.au",
            "z_id": 1234567,
            "password": "password123"
        }
        response = client.post('/api/auth/register', json=request_body)

        assert response.status_code == 400
        assert response.get_json()["error"] == "missing required fields"

class TestUserLogin:
    def test_login_successful(self, client):
        register_request_body = {
            "name": "John Doe",
            "email": "z1234567@ad.unsw.edu.au",
            "z_id": 1234567,
            "role": "student",
            "password": "password123"
        }
        client.post('/api/auth/register', json=register_request_body)

        login_request_body = {
            "email": "z1234567@ad.unsw.edu.au",
            "password": "password123"
        }
        response = client.post('/api/auth/login', json=login_request_body)

        assert response.status_code == 200
        assert response.get_json()["message"] == "user login successful"
        assert "token" in response.get_json()
    
    def test_login_missing_request_body(self, client):
        register_request_body = {
            "name": "John Doe",
            "email": "z1234567@ad.unsw.edu.au",
            "role": "student",
            "z_id": 1234567,
            "password": "password123"
        }
        client.post('/api/auth/register', json=register_request_body)

        response = client.post('/api/auth/login', json={})

        assert response.status_code == 400
        assert response.get_json()["error"] == "no data provided"

    def test_login_missing_required_fields(self, client):
        register_request_body = {
            "name": "John Doe",
            "email": "z1234567@ad.unsw.edu.au",
            "z_id": 1234567,
            "role": "student",
            "password": "password123"
        }
        client.post('/api/auth/register', json=register_request_body)

        login_request_body = {
            "email": "z1234567@ad.unsw.edu.au",
        }
        response = client.post('/api/auth/login', json=login_request_body)

        assert response.status_code == 400
        assert response.get_json()["error"] == "missing required fields"

    def test_login_invalid_email(self, client):
        register_request_body = {
            "name": "John Doe",
            "email": "z1234567@ad.unsw.edu.au",
            "z_id": 1234567,
            "role": "student",
            "password": "password123"
        }
        client.post('/api/auth/register', json=register_request_body)

        login_request_body = {
            "email": "z9876543@ad.unsw.edu.au",
            "password": "password123"
        }
        response = client.post('/api/auth/login', json=login_request_body)

        assert response.status_code == 401
        assert response.get_json()["error"] == "invalid email or password"

    def test_login_invalid_password(self, client):
        register_request_body = {
            "name": "John Doe",
            "email": "z1234567@ad.unsw.edu.au",
            "z_id": 1234567,
            "role": "student",
            "password": "password123"
        }
        client.post('/api/auth/register', json=register_request_body)

        login_request_body = {
            "email": "z1234567@ad.unsw.edu.au",
            "password": "Password123"
        }
        response = client.post('/api/auth/login', json=login_request_body)

        assert response.status_code == 401
        assert response.get_json()["error"] == "invalid email or password"
    
