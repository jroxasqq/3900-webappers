from datetime import datetime, timedelta
from bson import ObjectId
from server import get_db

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
    "title": "Tutorial 1: elements",
    "description": "a tutorial about elements of periodic table",
    "deadline": future_time,
    "release_date": current_time,
    "status": "open",
    "visibility": "All classroom members"
}

content_data_1 = {
    "type": "multiple_choice", 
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
  "type": "drag_and_drop",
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

def get_content_by_id(content_id)
    """
    Helper function to retrieve a content object directly from the database by its ID.
    
    :param content_id: The ID of the content to retrieve.
    :return: The content object as a dictionary, or None if not found.
    """
    db = get_db()  # Assuming you have a get_db() function to access the database.
    content = db.content.find_one({"_id": ObjectId(content_id)})
    return content
    


class TestCreateContent:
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

        assert content_res.status_code == 201