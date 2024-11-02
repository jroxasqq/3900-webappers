from datetime import datetime, timedelta, timezone
from pprint import pp
from server import get_db
from bson import ObjectId

current_time = datetime.now(timezone.utc)
release_date_passed = current_time - timedelta(weeks=3)
release_date_upcoming = current_time + timedelta(weeks=1)
deadline_upcoming = current_time + timedelta(weeks=2)
deadline_passed = current_time - timedelta(weeks=2)

educator_data = {
    "name": "John Doe",
    "email": "z1234567@ad.unsw.edu.au",
    "z_id": 1234567,
    "role": "educator",
    "password": "password123"
}

student_data = {
    "name": "Jane Smith",
    "email": "z1234568@ad.unsw.edu.au",
    "z_id": 1234568,
    "role": "student",
    "password": "password123"
}

educator_login_data = {
    "email": "z1234567@ad.unsw.edu.au",
    "password": "password123" 
}

student_login_data = {
    "email": "z1234568@ad.unsw.edu.au",
    "password": "password123" 
}

classroom_data = {
    "name": "Introduction to Chemistry",
    "course_code": "CHEM1234",
    "term": "24T3",
    "colour": "A3D8E6"
}


tutorial_opened = {
    "title": "tutorial opened",
    "description": "Tutorial to get you familiar with the chemistry lab environment",
    "deadline": deadline_upcoming,
    "release_date": release_date_passed,
    "status": "scheduled",
    "visibility": "all",
    "has_opened": "2024-05-14T13:27:45.000Z"
}
    
tutorial_closed = {
    "title": "tutorial closed",
    "description": "Tutorial to get you familiar with the chemistry lab environment",
    "deadline": deadline_upcoming,
    "release_date": release_date_passed,
    "status": "closed",
    "visibility": "all",
    "has_opened": "2024-05-14T13:27:45.000Z"
}

tutorial_scheduled_open = {
    "title": "tutorial scheduled opened",
    "description": "Tutorial to get you familiar with the chemistry lab environment",
    "deadline": deadline_upcoming,
    "release_date": release_date_passed,
    "status": "scheduled",
    "visibility": "all",
    "has_opened": "2024-05-14T13:27:45.000Z"
}

tutorial_scheduled_before_release_date = {
    "title": "tutorial before release date",
    "description": "Tutorial to get you familiar with the chemistry lab environment",
    "deadline": deadline_upcoming,
    "release_date": release_date_upcoming,
    "status": "scheduled",
    "visibility": "all",
    "has_opened": "2024-05-14T13:27:45.000Z"
}

tutorial_scheduled_after_deadline = {
    "title": "tutorial after deadline",
    "description": "Tutorial to get you familiar with the chemistry lab environment",
    "deadline": deadline_passed,
    "release_date": release_date_passed,
    "status": "scheduled",
    "visibility": "all",
    "has_opened": "2024-05-14T13:27:45.000Z"
}

tutorial_only_visible_to_educator = {
    "title": "tutorial only visible to educator",
    "description": "Tutorial to get you familiar with the chemistry lab environment",
    "deadline": "None",
    "release_date": "None",
    "status": "closed",
    "visibility": "all",
    "has_opened": "1970-01-01T00:00:00.000Z"
}


class TestGetTutorials():
    def test_get_tutorials_educator_view(self, client):
        # Register user
        reg_res = client.post('/api/auth/register', json=educator_data)
        educator_id = reg_res.get_json()["user_id"]

        # confirm registration
        client.post(f'/api/auth/confirm/{educator_id}')

        # Login with educator
        login_res = client.post('/api/auth/login', json=educator_login_data)
        token = login_res.get_json()['token']

        # Create classroom 
        class_res = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_data)
        class_id = class_res.get_json()["classroom_id"]

        # Create tutorials
        id1 = client.post(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'},json=tutorial_opened).get_json()["tutorial_id"]
        id2 = client.post(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'},json=tutorial_closed).get_json()["tutorial_id"]
        id3 = client.post(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'},json=tutorial_scheduled_after_deadline).get_json()["tutorial_id"]
        id4 = client.post(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'},json=tutorial_scheduled_before_release_date).get_json()["tutorial_id"]
        id5 = client.post(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'},json=tutorial_only_visible_to_educator).get_json()["tutorial_id"]
        id6 = client.post(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'},json=tutorial_scheduled_open).get_json()["tutorial_id"]

        # get tutorials 
        tutorial_list = client.get(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'}).get_json()
        assert len(tutorial_list) == 6

        for tutorial in tutorial_list:
            if tutorial["tutorial_id"] == id1:
                assert tutorial["status"] == "open"
            elif tutorial["tutorial_id"] == id2:
                assert tutorial["status"] == "closed"
            elif tutorial["tutorial_id"] == id3:
                assert tutorial["status"] == "closed"
            elif tutorial["tutorial_id"] == id4:
                assert tutorial["status"] == "closed"
            elif tutorial["tutorial_id"] == id5:
                assert tutorial["status"] == "closed"
            elif tutorial["tutorial_id"] == id6:
                assert tutorial["status"] == "open"



    def test_get_tutorials_student_view(self, client):
        # Register educator
        reg_res = client.post('/api/auth/register', json=educator_data)
        educator_id = reg_res.get_json()["user_id"]

        # confirm registration
        client.post(f'/api/auth/confirm/{educator_id}')

        # Login with educator
        login_res = client.post('/api/auth/login', json=educator_login_data)
        token = login_res.get_json()['token']

        # Create classroom 
        class_res = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_data)
        class_id = class_res.get_json()["classroom_id"]

        # Create tutorials
        id1 = client.post(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'},json=tutorial_opened).get_json()["tutorial_id"]
        id2 = client.post(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'},json=tutorial_closed).get_json()["tutorial_id"]
        id3 = client.post(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'},json=tutorial_scheduled_after_deadline).get_json()["tutorial_id"]
        id4 = client.post(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'},json=tutorial_scheduled_before_release_date).get_json()["tutorial_id"]
        id5 = client.post(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'},json=tutorial_only_visible_to_educator).get_json()["tutorial_id"]
        id6 = client.post(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'},json=tutorial_scheduled_open).get_json()["tutorial_id"]

        # Register student
        reg_res = client.post('/api/auth/register', json=student_data)
        student_id = reg_res.get_json()["user_id"]

        # confirm registration
        client.post(f'/api/auth/confirm/{student_id}')

        # Login with student
        login_res = client.post('/api/auth/login', json=student_login_data)
        token = login_res.get_json()['token']



        # student join classroom 
        db = get_db()
        classroom = db.classrooms.find_one({"_id": ObjectId(class_id)})
        join_code = classroom.get("join_code")
        join_request = {"join_code": join_code}
        client.put('/api/classroooms/join', headers={'Authorization': f'Bearer {token}'},json=join_request)


        # get tutorials 
        tutorial_list = client.get(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'}).get_json()

        pp(tutorial_list)
        assert len(tutorial_list) == 5

        for tutorial in tutorial_list:
            if tutorial["tutorial_id"] == id1:
                assert tutorial["status"] == "open"
            elif tutorial["tutorial_id"] == id2:
                assert tutorial["status"] == "closed"
            elif tutorial["tutorial_id"] == id3:
                assert tutorial["status"] == "closed"
            elif tutorial["tutorial_id"] == id4:
                assert tutorial["status"] == "closed"
            elif tutorial["tutorial_id"] == id6:
                assert tutorial["status"] == "open"