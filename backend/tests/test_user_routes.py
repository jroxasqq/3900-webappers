import pytest 

class TestUserRegistration:
    def test_register_success(self, client):
        request_body = {
            "name": "John Doe",
            "email": "z1234567@ad.unsw.edu.au",
            "z_id": 1234567,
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
            "z_id": 1234567,
            "password": "password123"
        }
        response = client.post('/api/auth/register', json=request_body)

        assert response.status_code == 400
        assert response.get_json()["error"] == "missing required fields"

# class TestUserLogin:
#     def test_login_successful(self, client):
    
#     def test_login_missing_request_body(self, client):

#     def test_login_missing_required_fields(self, client):

#     def test_login_invalid_email(self, client):

#     def test_login_invalid_password(self, client):
    
