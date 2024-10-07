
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

########################################
#                                      #
#  GET api/classrooms/{classroom_id}   #
#                                      #
########################################

# successfully get a classroom object
def test_get_classrooms_successful(client):
    # Register user
    register_request_body = {
        "name": "John Doe",
        "email": "z1234567@ad.unsw.edu.au",
        "z_id": 1234567,
        "role": "student",
        "password": "password123"
    }
    register_response = client.post('/api/auth/register', json=register_request_body)
    # Login with user
    login_request_body = {
        "email": "z1234567@ad.unsw.edu.au",
        "password": "password123"
    }
    login_response = client.post('/api/auth/login', json=login_request_body)
    user_id = login_response.get_json()['user_id']
    token = login_response.get_json()['token']
    # Create classroom request body
    classroom_request_body = {
        "name": "Introductory to Chemistry",
        "course_code": "CHEM1234",
        "term": "24T3",
        "colour": "A3D8E6"
    }
    post_classroom_response = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_request_body)

    # Extract information from post request
    classroom_id = post_classroom_response.get_json()["classroom_id"]
    # Get request
    get_response = client.get(f'/api/classroom/{classroom_id}', headers={'Authorization': f'Bearer {token}'})
    # Assert response was successful
    assert get_response.status_code == 200
    # Get response data
    data = get_response.get_json()
    # Assert length of data object
    assert len(data) == 11
    # Assert information in data
    assert "_id" in data
    assert data["_id"] == classroom_id
    assert data["educators"] == [user_id]
    assert data["course_code"] == "CHEM1234"
    assert data["name"] == "Introductory to Chemistry"
    assert data["term"] == "24T3"
    assert "instructor_code" in data
    assert "join_code" in data
    assert len(data["tutorials"]) == 0
    assert len(data["students"]) == 0
    assert data["colour"] == "A3D8E6"
    assert data["archived"] == False


# unsuccessful because invalid classroom id
def test_get_classrooms_invalid_id(client):
    # Create user - returns user_id and message
    register_request_body = {
        "name": "John Doe",
        "email": "z1234567@ad.unsw.edu.au",
        "z_id": 1234567,
        "role": "student",
        "password": "password123"
    }
    client.post('/api/auth/register', json=register_request_body)
    # Login with user
    login_request_body = {
        "email": "z1234567@ad.unsw.edu.au",
        "password": "password123"
    }
    login_response = client.post('/api/auth/login', json=login_request_body)
    token = login_response.get_json()['token']

    # Invalid id
    invalid_classroom_id = "invalid-id"
    # Get request
    get_response = client.get(f'/api/classroom/{invalid_classroom_id}', headers={'Authorization': f'Bearer {token}'})
    assert get_response.status_code == 400
    assert get_response.get_json()["error"] == "invalid classroom id format"

# missing token
def test_get_classrooms_missing_token(client):
    # Create user - returns user_id and message
    register_request_body = {
        "name": "John Doe",
        "email": "z1234567@ad.unsw.edu.au",
        "z_id": 1234567,
        "role": "student",
        "password": "password123"
    }
    client.post('/api/auth/register', json=register_request_body)

    # Login with user
    login_request_body = {
        "email": "z1234567@ad.unsw.edu.au",
        "password": "password123"
    }
    login_response = client.post('/api/auth/login', json=login_request_body)
    token = login_response.get_json()['token']
    # Create classroom request body
    classroom_request_body = {
        "name": "Introductory to Chemistry",
        "course_code": "CHEM1234",
        "term": "24T3",
        "colour": "A3D8E6"
    }
    post_classroom_response = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_request_body)
    
    # Extract information from post request
    classroom_id = post_classroom_response.get_json()["classroom_id"]

    # Get request
    get_response = client.get(f'/api/classroom/{classroom_id}')

    # Assert response was successful
    assert get_response.status_code == 401
    assert get_response.get_json()["error"] == "token is missing"

## invalid token
def test_get_classrooms_invalid_token(client):
    # Create user - returns user_id and message
    register_request_body = {
        "name": "John Doe",
        "email": "z1234567@ad.unsw.edu.au",
        "z_id": 1234567,
        "role": "student",
        "password": "password123"
    }
    client.post('/api/auth/register', json=register_request_body)

    # Login with user
    login_request_body = {
        "email": "z1234567@ad.unsw.edu.au",
        "password": "password123"
    }
    login_response = client.post('/api/auth/login', json=login_request_body)
    token = login_response.get_json()['token']
    invalid_token = "invalid-token"

    # Create classroom request body
    classroom_request_body = {
        "name": "Introductory to Chemistry",
        "course_code": "CHEM1234",
        "term": "24T3",
        "colour": "A3D8E6"
    }
    post_classroom_response = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_request_body)

    # Extract information from post request
    classroom_id = post_classroom_response.get_json()["classroom_id"]
    # Get request
    get_response = client.get(f'/api/classroom/{classroom_id}', headers={'Authorization': f'Bearer {invalid_token}'})

    # Assert response was successful
    assert get_response.status_code == 401
    assert get_response.get_json()["error"] == "Invalid token"

########################################
#                                      #
#  PUT api/classrooms/{classroom_id}   #
#                                      #
########################################

# Successful update
def test_update_one_detail_successful(client):
    # Register user
    register_request_body = {
        "name": "John Doe",
        "email": "z1234567@ad.unsw.edu.au",
        "z_id": 1234567,
        "role": "student",
        "password": "password123"
    }
    client.post('/api/auth/register', json=register_request_body)
    # Login with user
    login_request_body = {
        "email": "z1234567@ad.unsw.edu.au",
        "password": "password123"
    }
    login_response = client.post('/api/auth/login', json=login_request_body)
    user_id = login_response.get_json()['user_id']
    token = login_response.get_json()['token']
    # Create classroom request body
    classroom_request_body = {
        "name": "Introductory to Chemistry",
        "course_code": "CHEM1234",
        "term": "24T3",
        "colour": "A3D8E6"
    }
    post_classroom_response = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_request_body)

    # Extract information from post request
    classroom_id = post_classroom_response.get_json()["classroom_id"]
    
    # Updated data
    updated_data = {
        "name": "Introduction to Chemistry"
    }
    # Put request
    put_response = client.put(f'/api/classroom/{classroom_id}', headers={'Authorization': f'Bearer {token}'},json=updated_data)
    assert put_response.status_code == 200
    assert put_response.get_json()["message"] == "classroom updated successfully"

    # Check data for classroom has been updated
    get_response = client.get(f'/api/classroom/{classroom_id}', headers={'Authorization': f'Bearer {token}'})
    data = get_response.get_json()
    
    assert len(data) == 11
    assert data["name"] == "Introduction to Chemistry"
# Classroom not found
def test_update_multiple_details_successful(client):
    # Register user
    register_request_body = {
        "name": "John Doe",
        "email": "z1234567@ad.unsw.edu.au",
        "z_id": 1234567,
        "role": "student",
        "password": "password123"
    }
    client.post('/api/auth/register', json=register_request_body)
    # Login with user
    login_request_body = {
        "email": "z1234567@ad.unsw.edu.au",
        "password": "password123"
    }
    login_response = client.post('/api/auth/login', json=login_request_body)
    user_id = login_response.get_json()['user_id']
    token = login_response.get_json()['token']
    # Create classroom request body
    classroom_request_body = {
        "name": "Introductory to Chemistry",
        "course_code": "CHEM1234",
        "term": "24T3",
        "colour": "A3D8E6"
    }
    post_classroom_response = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_request_body)

    # Extract information from post request
    classroom_id = post_classroom_response.get_json()["classroom_id"]
    
    # Register a 2nd user
    register_request_body = {
        "name": "John Smith",
        "email": "z1234937@ad.unsw.edu.au",
        "z_id": 1234937,
        "role": "educator",
        "password": "password123"
    }
    register_response = client.post('/api/auth/register', json=register_request_body)
    user_id2 = register_response.get_json()['user_id']
    # Updated data
    updated_data = {
        "name": "Introduction to Chemistry",
        "course_code": "CHEM1001",
        "term": "25T1",
        "educators": [user_id2]
    }
    # Put request
    put_response = client.put(f'/api/classroom/{classroom_id}', headers={'Authorization': f'Bearer {token}'},json=updated_data)
    assert put_response.status_code == 200
    assert put_response.get_json()["message"] == "classroom updated successfully"

    # Check data for classroom has been updated
    get_response = client.get(f'/api/classroom/{classroom_id}', headers={'Authorization': f'Bearer {token}'})
    data = get_response.get_json()
    
    assert len(data) == 11
    assert data["name"] == "Introduction to Chemistry"
    assert data["course_code"] == "CHEM1001"
    assert data["term"] == "25T1"
    assert data["educators"] == [user_id2]

# Invalid data
def test_update_classroom_invalid_data(client):
    register_request_body = {
        "name": "John Doe",
        "email": "z1234567@ad.unsw.edu.au",
        "z_id": 1234567,
        "role": "student",
        "password": "password123"
    }
    client.post('/api/auth/register', json=register_request_body)
    # Login with user
    login_request_body = {
        "email": "z1234567@ad.unsw.edu.au",
        "password": "password123"
    }
    login_response = client.post('/api/auth/login', json=login_request_body)
    user_id = login_response.get_json()['user_id']
    token = login_response.get_json()['token']
    # Create classroom request body
    classroom_request_body = {
        "name": "Introductory to Chemistry",
        "course_code": "CHEM1234",
        "term": "24T3",
        "colour": "A3D8E6"
    }
    post_classroom_response = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_request_body)

    # Extract information from post request
    classroom_id = post_classroom_response.get_json()["classroom_id"]
    
    # Register a 2nd user
    register_request_body = {
        "name": "John Smith",
        "email": "z1234937@ad.unsw.edu.au",
        "z_id": 1234937,
        "role": "educator",
        "password": "password123"
    }
    register_response = client.post('/api/auth/register', json=register_request_body)
    user_id2 = register_response.get_json()['user_id']
    # Updated data
    updated_data = {
        "name": "Introduction to Chemistry",
        "course_code": "CHEM1001",
        "term": "25T1",
        "educators": [user_id2]
    }
    # Put request
    put_response = client.put(f'/api/classroom/{classroom_id}', headers={'Authorization': f'Bearer {token}'},json=updated_data)
    assert put_response.status_code == 200
    assert put_response.get_json()["message"] == "classroom updated successfully"

    # Check data for classroom has been updated
    get_response = client.get(f'/api/classroom/{classroom_id}', headers={'Authorization': f'Bearer {token}'})
    data = get_response.get_json()
    
    assert len(data) == 11
    assert data["name"] == "Introduction to Chemistry"
    assert data["course_code"] == "CHEM1001"
    assert data["term"] == "25T1"
    assert data["educators"] == [user_id2]


# missing token
def test_update_classroom_missing_token(client):
    # Register user
    register_request_body = {
        "name": "John Doe",
        "email": "z1234567@ad.unsw.edu.au",
        "z_id": 1234567,
        "role": "student",
        "password": "password123"
    }
    client.post('/api/auth/register', json=register_request_body)
    # Login with user
    login_request_body = {
        "email": "z1234567@ad.unsw.edu.au",
        "password": "password123"
    }
    login_response = client.post('/api/auth/login', json=login_request_body)
    user_id = login_response.get_json()['user_id']
    token = login_response.get_json()['token']
    # Create classroom request body
    classroom_request_body = {
        "name": "Introductory to Chemistry",
        "course_code": "CHEM1234",
        "term": "24T3",
        "colour": "A3D8E6"
    }
    post_classroom_response = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_request_body)

    # Extract information from post request
    classroom_id = post_classroom_response.get_json()["classroom_id"]
    
    # Updated data
    updated_data = {
        "name": "Introduction to Chemistry"
    }
    # Put request
    put_response = client.put(f'/api/classroom/{classroom_id}',json=updated_data)
    assert put_response.status_code == 401
    assert put_response.get_json()["error"] == "token is missing"

# invalid token
def test_update_classroom_invalid_token(client):
    # Register user
    register_request_body = {
        "name": "John Doe",
        "email": "z1234567@ad.unsw.edu.au",
        "z_id": 1234567,
        "role": "student",
        "password": "password123"
    }
    client.post('/api/auth/register', json=register_request_body)
    # Login with user
    login_request_body = {
        "email": "z1234567@ad.unsw.edu.au",
        "password": "password123"
    }
    login_response = client.post('/api/auth/login', json=login_request_body)
    user_id = login_response.get_json()['user_id']
    token = login_response.get_json()['token']
    # Create classroom request body
    classroom_request_body = {
        "name": "Introductory to Chemistry",
        "course_code": "CHEM1234",
        "term": "24T3",
        "colour": "A3D8E6"
    }
    post_classroom_response = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_request_body)

    # Extract information from post request
    classroom_id = post_classroom_response.get_json()["classroom_id"]
    
    # Updated data
    updated_data = {
        "name": "Introduction to Chemistry"
    }
    invalid_token = "invalid-token"
    # Put request
    put_response = client.put(f'/api/classroom/{classroom_id}', headers={'Authorization': f'Bearer {invalid_token}'},json=updated_data)
    assert put_response.status_code == 401
    assert put_response.get_json()["error"] == "Invalid token"

# Invalid classroom ID format
def test_update_classroom_invalid_classroomid_format(client):
    # Register user
    register_request_body = {
        "name": "John Doe",
        "email": "z1234567@ad.unsw.edu.au",
        "z_id": 1234567,
        "role": "student",
        "password": "password123"
    }
    client.post('/api/auth/register', json=register_request_body)
    # Login with user
    login_request_body = {
        "email": "z1234567@ad.unsw.edu.au",
        "password": "password123"
    }
    login_response = client.post('/api/auth/login', json=login_request_body)
    user_id = login_response.get_json()['user_id']
    token = login_response.get_json()['token']
    # Create classroom request body
    classroom_request_body = {
        "name": "Introductory to Chemistry",
        "course_code": "CHEM1234",
        "term": "24T3",
        "colour": "A3D8E6"
    }
    post_classroom_response = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_request_body)

    invalid_classroom_id = "invalid_id"
    
    # Updated data
    updated_data = {
        "name": "Introduction to Chemistry"
    }
    # Put request
    put_response = client.put(f'/api/classroom/{invalid_classroom_id}', headers={'Authorization': f'Bearer {token}'},json=updated_data)
    assert put_response.status_code == 400
    assert put_response.get_json()["error"] == "invalid classroom id format"

# No data provided
def test_update_classroom_no_data(client):
    # Register user
    register_request_body = {
        "name": "John Doe",
        "email": "z1234567@ad.unsw.edu.au",
        "z_id": 1234567,
        "role": "student",
        "password": "password123"
    }
    client.post('/api/auth/register', json=register_request_body)
    # Login with user
    login_request_body = {
        "email": "z1234567@ad.unsw.edu.au",
        "password": "password123"
    }
    login_response = client.post('/api/auth/login', json=login_request_body)
    user_id = login_response.get_json()['user_id']
    token = login_response.get_json()['token']
    # Create classroom request body
    classroom_request_body = {
        "name": "Introductory to Chemistry",
        "course_code": "CHEM1234",
        "term": "24T3",
        "colour": "A3D8E6"
    }
    post_classroom_response = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_request_body)

    # Extract information from post request
    classroom_id = post_classroom_response.get_json()["classroom_id"]
    # Updated data
    updated_data = {}
    # Put request
    put_response = client.put(f'/api/classroom/{classroom_id}', headers={'Authorization': f'Bearer {token}'},json=updated_data)
    print(put_response.get_json())
    assert put_response.status_code == 400
    assert put_response.get_json()["error"] == "no data provided"