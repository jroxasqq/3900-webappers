
class TestCreateClassroom():
    def test_create_classroom_success(self, client):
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
        login_response = client.post('/api/auth/login', json=login_request_body)
        token = login_response.get_json()['token']

        classroom_request_body = {
            "name": "Introduction to Chemistry",
            "course_code": "CHEM1234",
            "term": "24T3",
            "colour": "A3D8E6"
        }

        res = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_request_body)

        assert res.status_code == 201
        assert res.get_json()["message"] == "classroom created successfully"
        assert "classroom_id" in res.get_json()
    
    def test_token_missing(self, client):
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
        login_response = client.post('/api/auth/login', json=login_request_body)
        token = login_response.get_json()['token']

        classroom_request_body = {
            "name": "Introduction to Chemistry",
            "course_code": "CHEM1234",
            "term": "24T3",
            "colour": "A3D8E6"
        }

        res = client.post('/api/classroom', json=classroom_request_body)

        assert res.status_code == 401
        assert res.get_json()["error"] == "token is missing"

    def test_invalid_token(self, client):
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
        login_response = client.post('/api/auth/login', json=login_request_body)
        token = login_response.get_json()['token'] + '1'

        classroom_request_body = {
            "name": "Introduction to Chemistry",
            "course_code": "CHEM1234",
            "term": "24T3",
            "colour": "A3D8E6"
        }

        res = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_request_body)

        assert res.status_code == 401
        assert res.get_json()["error"] == "invalid token"

    def test_missing_request_body(self, client):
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
        login_response = client.post('/api/auth/login', json=login_request_body)
        token = login_response.get_json()['token']

        res = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json={})

        assert res.status_code == 400
        assert res.get_json()["error"] == "no data provided"

    def test_missing_required_fields(self, client):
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
        login_response = client.post('/api/auth/login', json=login_request_body)
        token = login_response.get_json()['token']

        classroom_request_body = {
            "name": "Introduction to Chemistry",
            "course_code": "CHEM1234",
            "colour": "A3D8E6"
        }

        res = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_request_body)

        assert res.status_code == 400
        assert res.get_json()["error"] == "missing required fields"

    # classrooms with the same name, code and term by the same user - error
    def test_classroom_already_exists(self, client):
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
        login_response = client.post('/api/auth/login', json=login_request_body)
        token = login_response.get_json()['token']

        classroom_request_body = {
            "name": "Introduction to Chemistry",
            "course_code": "CHEM1234",
            "term": "24T3",
            "colour": "A3D8E6"
        }

        client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_request_body)
        res = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_request_body)

        assert res.status_code == 400
        assert res.get_json()["error"] == "classroom already exists"
    
    # Same classroom name and code but different terms by the same user - success
    def test_same_classroom_different_term(self, client):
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
        login_response = client.post('/api/auth/login', json=login_request_body)
        token = login_response.get_json()['token']

        classroom_request_body_1 = {
            "name": "Introduction to Chemistry",
            "course_code": "CHEM1234",
            "term": "24T3",
            "colour": "A3D8E6"
        }
        client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_request_body_1)

        classroom_request_body_2 = {
            "name": "Introduction to Chemistry",
            "course_code": "CHEM1234",
            "term": "25T1",
            "colour": "B3D8M6"
        }
        res = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_request_body_2)

        assert res.status_code == 201
        assert res.get_json()["message"] == "classroom created successfully"
        assert "classroom_id" in res.get_json()

    # classroom with the same name, code and term by different users - success
    def test_same_class_different_educator(self, client):
        user_1 = {
            "name": "John Doe",
            "email": "z1234567@ad.unsw.edu.au",
            "z_id": 1234567,
            "role": "educator",
            "password": "password123"
        }

        user_2 = {
            "name": "Jane Smith",
            "email": "z1122334@ad.unsw.edu.au",
            "z_id": 1122334,
            "role": "educator",
            "password": "securepassword123"
        }
        client.post('/api/auth/register', json=user_1)
        client.post('/api/auth/register', json=user_2)

        login_1 = {
            "email": "z1234567@ad.unsw.edu.au",
            "password": "password123"
        }

        login_2 = {
            "email": "z1122334@ad.unsw.edu.au",
            "password": "securepassword123"
        }

        login_response_1 = client.post('/api/auth/login', json=login_1)
        login_response_2 = client.post('/api/auth/login', json=login_2)
        token1 = login_response_1.get_json()['token']
        token2 = login_response_2.get_json()['token']

        classroom_request_body = {
            "name": "Introduction to Chemistry",
            "course_code": "CHEM1234",
            "term": "24T3",
            "colour": "A3D8E6"
        }
        client.post('/api/classroom', headers={'Authorization': f'Bearer {token1}'},json=classroom_request_body)
        res = client.post('/api/classroom', headers={'Authorization': f'Bearer {token2}'},json=classroom_request_body)

        assert res.status_code == 201
        assert res.get_json()["message"] == "classroom created successfully"
        assert "classroom_id" in res.get_json()
    
