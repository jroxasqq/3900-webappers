from datetime import datetime, timedelta, timezone
from bson import ObjectId
from server import get_db

current_time = datetime.now(timezone.utc)
future_time = current_time + timedelta(weeks=1)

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
    "title": "Tutorial 1: elements",
    "description": "a tutorial about elements of periodic table",
    "deadline": future_time,
    "release_date": current_time,
    "status": "open",
    "visibility": "All classroom members"
}

content_data_1 = {
    "type": "multiple choice", 
    "parent": None,
    "order": 1,
    "question": "What is the chemical symbol for water?",
    "options": ["H2", "O2", "CO2", "H20"],
    "correct_answer": 3
}
    
content_data_2 = {
  "type": "video",
  "parent": None,
  "order": 2,
  "url": "https://example.com/chemistry-video.mp4",
  "description": "This video explains the basic concepts of chemical reactions."
}
    
content_data_3 = {
  "type": "drag and drop",
  "parent": None,
  "order": 3,
  "question": "Drag and drop the elements into the correct groups.",
  "items": [
    {
      "id": "hydrogen",
      "label": "Hydrogen"
    },
    {
      "id": "helium",
      "label": "Helium"
    },
    {
      "id": "oxygen",
      "label": "Oxygen"
    }
  ],
  "groups": [
    {
      "id": "group1",
      "label": "Noble Gases"
    },
    {
      "id": "group2",
      "label": "Non-Metals"
    }
  ],
  "correct_matches": {
    "hydrogen": "group2",
    "helium": "group1",
    "oxygen": "group2"
  }
}

def get_content_by_id(content_id):
    db = get_db()  
    content = db.content.find_one({"_id": ObjectId(content_id)})
    return content
    
class TestCreateContent:
    # adding one piece of content
    def test_create_content_success(self, client):
        # Register user
        reg_res = client.post('/api/auth/register', json=register_data)
        user_id = reg_res.get_json()["user_id"]

        # confirm registration
        client.post(f'/api/auth/confirm/{user_id}')

        # Login with user
        login_res = client.post('/api/auth/login', json=login_data)
        user_id = login_res.get_json()['user_id']
        token = login_res.get_json()['token']

        # Create classroom 
        class_res = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_data)
        class_id = class_res.get_json()["classroom_id"]

        # Create tutorial
        tute_res = client.post(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'},json=tutorial_data)
        tute_id = tute_res.get_json()["tutorial_id"]

        # Create content
        content_res = client.post(f'/api/tutorial/{tute_id}/content', headers={'Authorization': f'Bearer {token}'},json=content_data_1)
        content_id = content_res.get_json()["content_id"]
        content_data = get_content_by_id(content_id)

        assert content_res.status_code == 201
        assert content_data.get("type") == "multiple choice"
        assert content_data.get("question") == "What is the chemical symbol for water?"
        assert content_data.get("tutorial_id") == tute_id
        assert content_data.get("parent") == None

    # test adding multiple content
    def test_create_multiple_content(self, client):
        # Register user
        reg_res = client.post('/api/auth/register', json=register_data)
        user_id = reg_res.get_json()["user_id"]

        # confirm registration
        client.post(f'/api/auth/confirm/{user_id}')

        # Login with user
        login_res = client.post('/api/auth/login', json=login_data)
        user_id = login_res.get_json()['user_id']
        token = login_res.get_json()['token']

        # Create classroom 
        class_res = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_data)
        class_id = class_res.get_json()["classroom_id"]

        # Create tutorial
        tute_res = client.post(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'},json=tutorial_data)
        tute_id = tute_res.get_json()["tutorial_id"]

        # Create content
        content_res_1 = client.post(f'/api/tutorial/{tute_id}/content', headers={'Authorization': f'Bearer {token}'},json=content_data_1)
        content_id_1 = content_res_1.get_json()["content_id"]
        content_1 = get_content_by_id(content_id_1)

        content_res_2 = client.post(f'/api/tutorial/{tute_id}/content', headers={'Authorization': f'Bearer {token}'},json=content_data_2)
        content_id_2 = content_res_2.get_json()["content_id"]
        content_2 = get_content_by_id(content_id_2)

        content_res_3 = client.post(f'/api/tutorial/{tute_id}/content', headers={'Authorization': f'Bearer {token}'},json=content_data_3)
        content_id_3 = content_res_3.get_json()["content_id"]
        content_3 = get_content_by_id(content_id_3)

        assert content_res_1.status_code == 201
        assert content_res_2.status_code == 201
        assert content_res_3.status_code == 201

        assert content_1.get("type") == "multiple choice"
        assert content_2.get("type") == "video"
        assert content_3.get("type") == "drag and drop"

        assert content_1.get("tutorial_id") == tute_id
        assert content_2.get("tutorial_id") == tute_id
        assert content_3.get("tutorial_id") == tute_id

    # test adding child (adaptive pathway) content
    def test_adaptive_content(self, client):
        # Register user
        reg_res = client.post('/api/auth/register', json=register_data)
        user_id = reg_res.get_json()["user_id"]

        # confirm registration
        client.post(f'/api/auth/confirm/{user_id}')

        # Login with user
        login_res = client.post('/api/auth/login', json=login_data)
        user_id = login_res.get_json()['user_id']
        token = login_res.get_json()['token']

        # Create classroom 
        class_res = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_data)
        class_id = class_res.get_json()["classroom_id"]

        # Create tutorial
        tute_res = client.post(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'},json=tutorial_data)
        tute_id = tute_res.get_json()["tutorial_id"]

        # Create content
        parent_res = client.post(f'/api/tutorial/{tute_id}/content', headers={'Authorization': f'Bearer {token}'},json=content_data_1)
        parent_id = parent_res.get_json()["content_id"]
        parent = get_content_by_id(parent_id)

        child_data = content_data_3
        child_data["parent"] = parent_id
        child_data["order"] = 1

        child_res = client.post(f'/api/tutorial/{tute_id}/content', headers={'Authorization': f'Bearer {token}'},json=child_data)
        child_id = child_res.get_json()["content_id"]
        child = get_content_by_id(child_id)
        
        assert parent_res.status_code == 201
        assert child_res.status_code == 201

        assert parent.get("parent") == None
        assert child.get("parent") == parent_id

        assert parent.get("tutorial_id") == tute_id
        assert child.get("tutorial_id") == tute_id

    # test tutorial_id is not valid
    def test_tutorial_not_valid(self, client):
        # Register user
        reg_res = client.post('/api/auth/register', json=register_data)
        user_id = reg_res.get_json()["user_id"]

        # confirm registration
        client.post(f'/api/auth/confirm/{user_id}')

        # Login with user
        login_res = client.post('/api/auth/login', json=login_data)
        user_id = login_res.get_json()['user_id']
        token = login_res.get_json()['token']

        # Create classroom 
        class_res = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_data)
        class_id = class_res.get_json()["classroom_id"]

        # Create tutorial
        tute_res = client.post(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'},json=tutorial_data)

        # Create content using wrong id
        content_res = client.post(f'/api/tutorial/{class_id}/content', headers={'Authorization': f'Bearer {token}'},json=content_data_1)

        assert content_res.status_code == 404
        assert content_res.get_json().get("error") == "tutorial does not exist"
  
    # test parent is not valid 
    def test_parent_not_valid(self, client):
        # Register user
        reg_res = client.post('/api/auth/register', json=register_data)
        user_id = reg_res.get_json()["user_id"]

        # confirm registration
        client.post(f'/api/auth/confirm/{user_id}')

        # Login with user
        login_res = client.post('/api/auth/login', json=login_data)
        user_id = login_res.get_json()['user_id']
        token = login_res.get_json()['token']

        # Create classroom 
        class_res = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_data)
        class_id = class_res.get_json()["classroom_id"]

        # Create tutorial
        tute_res = client.post(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'},json=tutorial_data)
        tute_id = tute_res.get_json()["tutorial_id"]

        # Create content
        parent_res = client.post(f'/api/tutorial/{tute_id}/content', headers={'Authorization': f'Bearer {token}'},json=content_data_1)
        parent_id = parent_res.get_json()["content_id"]

        child_data = content_data_3
        child_data["parent"] = tute_id
        child_data["order"] = 1

        child_res = client.post(f'/api/tutorial/{tute_id}/content', headers={'Authorization': f'Bearer {token}'},json=child_data)
        
        assert child_res.status_code == 404
        assert child_res.get_json().get("error") == "cannot find parent object"


