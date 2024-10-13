from datetime import datetime, timedelta

current_time = datetime.utcnow()
future_time = current_time + timedelta(weeks=1)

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

classroom_data = {
    "name": "Introduction to Chemistry",
    "course_code": "CHEM1234",
    "term": "24T3",
    "colour": "A3D8E6"
}

tutorial_data = {
    "title": "Chemistry labs",
    "description": "Tutorial to get you familiar with the chemistry lab environment",
    "deadline": future_time,
    "release_date": current_time,
    "status": "open",
    "visibility": "all"
}

class TestCreateResponse():
    def test_create_response_success(self, client):
        # register user
        register_response = client.post('/api/auth/register', json=register_data)
        user_id = register_response.get_json()["user_id"]  

        # confirm and login
        client.post(f'/api/auth/confirm/{user_id}')
        login_response = client.post('/api/auth/login', json=login_data)
        token = login_response.get_json()['token']

        # create classroom
        client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_data)

        # create tutorial 
        client.post('/api/tutorials', headers={'Authorization': f'Bearer {token}'},json=classroom_data)
