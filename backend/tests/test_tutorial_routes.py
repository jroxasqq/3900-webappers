from server import SECRET_KEY
from helpers import create_token 

register_data = {
    "name": "John Doe",
    "email": "z1234567@ad.unsw.edu.au",
    "z_id": 1234567,
    "role": "educator",
    "password": "password123"
}

login_data = {
    "email": "z1234567@ad.unsw.edu.au",
    "password": "password123" 
}

classroom_data = {
    "name": "Introduction to Chemistry",
    "course_code": "CHEM1234",
    "term": "24T3",
    "colour": "A3D8E6"
}

tutorial_data = {
    "title": "Tutorial 1: Intro to Labs",
    "description": "Introductory lesson",
    "deadline": "2024-08-21T21:01:49Z",
    "release_date": "2024-08-21T21:01:49Z",
    "status": "open",
    "visibility": "all classroom members"
}

class TestCreateTutorial():
    def test_create_tutorial_success(self, client):
        register_response = client.post('/api/auth/register', json=register_data)
        user_id = register_response.get_json()["user_id"]

        client.post(f'/api/auth/confirm/{user_id}')
        login_response = client.post('/api/auth/login', json=login_data)
        token = login_response.get_json()['token']

        post_classroom_response = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'}, json=classroom_data)
        classroom_id = post_classroom_response.get_json()["classroom_id"]

        res = client.post(f'/api/classrooms/{classroom_id}/tutorials', headers={'Authorization': f'Bearer {token}'}, json=tutorial_data)

        assert res.status_code == 201
        assert res.get_json()["message"] == "tutorial created successfully"
        assert "tutorial_id" in res.get_json()
    
    def test_token_missing(self, client):
        register_response = client.post('/api/auth/register', json=register_data)
        user_id = register_response.get_json()["user_id"]

        client.post(f'/api/auth/confirm/{user_id}')
        
        login_response = client.post('/api/auth/login', json=login_data)
        token = login_response.get_json()['token']

        post_classroom_response = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'}, json=classroom_data)
        classroom_id = post_classroom_response.get_json()["classroom_id"]

        res = client.post(f'/api/classrooms/{classroom_id}/tutorials', json=tutorial_data)

        assert res.status_code == 401
        assert res.get_json()["error"] == "token is missing"

    def test_invalid_token(self, client):
        register_response = client.post('/api/auth/register', json=register_data)
        user_id = register_response.get_json()["user_id"]
        client.post(f'/api/auth/confirm/{user_id}')

        login_response = client.post('/api/auth/login', json=login_data)
        token = login_response.get_json()['token']

        post_classroom_response = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'}, json=classroom_data)
        classroom_id = post_classroom_response.get_json()["classroom_id"]

        invalid_token = token + '1'

        res = client.post(f'/api/classrooms/{classroom_id}/tutorials', headers={'Authorization': f'Bearer {invalid_token}'}, json=tutorial_data)

        assert res.status_code == 401
        assert res.get_json()["error"] == "invalid token"
    
    def test_missing_request_body(self, client):
        register_response = client.post('/api/auth/register', json=register_data)
        user_id = register_response.get_json()["user_id"]
        client.post(f'/api/auth/confirm/{user_id}')

        login_response = client.post('/api/auth/login', json=login_data)
        token = login_response.get_json()['token']

        post_classroom_response = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'}, json=classroom_data)
        classroom_id = post_classroom_response.get_json()["classroom_id"]

        res = client.post(f'/api/classrooms/{classroom_id}/tutorials', headers={'Authorization': f'Bearer {token}'}, json={})

        assert res.status_code == 400
        assert res.get_json()["error"] == "no data provided"

    def test_missing_required_fields(self, client):
        register_response = client.post('/api/auth/register', json=register_data)
        user_id = register_response.get_json()["user_id"]
        client.post(f'/api/auth/confirm/{user_id}')
        
        login_response = client.post('/api/auth/login', json=login_data)
        token = login_response.get_json()['token']

        post_classroom_response = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'}, json=classroom_data)
        classroom_id = post_classroom_response.get_json()["classroom_id"]

        incomplete_tutorial_data = {
            "description": "Introductory lesson",
            "deadline": "2024-08-21T21:01:49Z",
            "release_date": "2024-08-21T21:01:49Z",
            "status": "open",
            "visibility": "all classroom members"
        }

        res = client.post(f'/api/classrooms/{classroom_id}/tutorials', headers={'Authorization': f'Bearer {token}'}, json=incomplete_tutorial_data)

        assert res.status_code == 400
        assert res.get_json()["error"] == "missing required fields"

class TestGetTutorials:
    def test_get_tutorials_success(self, client):
        register_response = client.post('/api/auth/register', json=register_data)
        user_id = register_response.get_json()["user_id"]

        client.post(f'/api/auth/confirm/{user_id}')
        login_response = client.post('/api/auth/login', json=login_data)
        token = login_response.get_json()['token']

        post_classroom_response = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'}, json=classroom_data)
        classroom_id = post_classroom_response.get_json()["classroom_id"]

        client.post(f'/api/classrooms/{classroom_id}/tutorials', headers={'Authorization': f'Bearer {token}'}, json=tutorial_data)

        res = client.get(f'/api/classrooms/{classroom_id}/tutorials', headers={'Authorization': f'Bearer {token}'})
        assert res.status_code == 200
        assert isinstance(res.get_json(), list)

class TestDeleteTutorial:
    def test_delete_tutorial_success(self, client):
        register_response = client.post('/api/auth/register', json=register_data)
        user_id = register_response.get_json()["user_id"]

        client.post(f'/api/auth/confirm/{user_id}')
        login_response = client.post('/api/auth/login', json=login_data)
        token = login_response.get_json()['token']

        post_classroom_response = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'}, json=classroom_data)
        classroom_id = post_classroom_response.get_json()["classroom_id"]

        create_tutorial_response = client.post(f'/api/classrooms/{classroom_id}/tutorials', headers={'Authorization': f'Bearer {token}'}, json=tutorial_data)
        tutorial_id = create_tutorial_response.get_json()["tutorial_id"]

        res = client.delete(f'/api/tutorials/{tutorial_id}', headers={'Authorization': f'Bearer {token}'})
        assert res.status_code == 200
        assert res.get_json()["message"] == "Tutorial deleted successfully"

    # def test_delete_tutorial_invalid_id(client):
    #     register_response = client.post('/api/auth/register', json=register_data)
    #     user_id = register_response.get_json()["user_id"]

    #     client.post(f'/api/auth/confirm/{user_id}')
    #     login_response = client.post('/api/auth/login', json=login_data)
    #     token = login_response.get_json()['token']

    #     post_classroom_response = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'}, json=classroom_data)
    #     classroom_id = post_classroom_response.get_json()["classroom_id"]
    #     create_tutorial_response = client.post(f'/api/classrooms/{classroom_id}/tutorials', headers={'Authorization': f'Bearer {token}'}, json=tutorial_data)

    #     invalid_tutorial_id = "invalid-id"
    #     delete_response = client.delete(f'/api/tutorials/{invalid_tutorial_id}', headers={'Authorization': f'Bearer {token}'})

    #     assert delete_response.status_code == 400
    #     assert delete_response.get_json()["error"] == "invalid tutorial id format"
    
    # def test_delete_tutorial_twice(client):
    #     register_response = client.post('/api/auth/register', json=register_data)
    #     user_id = register_response.get_json()["user_id"]

    #     client.post(f'/api/auth/confirm/{user_id}')
    #     login_response = client.post('/api/auth/login', json=login_data)
    #     token = login_response.get_json()['token']

    #     post_classroom_response = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'}, json=classroom_data)
    #     classroom_id = post_classroom_response.get_json()["classroom_id"]

    #     create_tutorial_response = client.post(f'/api/classrooms/{classroom_id}/tutorials', headers={'Authorization': f'Bearer {token}'}, json=tutorial_data)
    #     tutorial_id = create_tutorial_response.get_json()["tutorial_id"]

    #     delete_response = client.delete(f'/api/tutorials/{tutorial_id}', headers={'Authorization': f'Bearer {token}'})
    #     assert delete_response.status_code == 200

    #     delete_response2 = client.delete(f'/api/tutorials/{tutorial_id}', headers={'Authorization': f'Bearer {token}'})
    #     assert delete_response2.status_code == 404
    #     assert delete_response2.get_json()["error"] == "Tutorial not found"