from datetime import datetime, timedelta, timezone
from bson import ObjectId
from server import get_db
from pprint import pp
import copy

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
    "title": "2.1 Water",
    "question": "What is the chemical symbol for water?",
    "options": ["H2", "O2", "CO2", "H20"],
    "correct_answer": "H20",
    "adaptive_pathway": {
        "type": "right and wrong",
        "on_correct": None, 
        "on_incorrect": None,
    }
}
    
content_data_2 = {
  "type": "video",
  "title": "1.1 Intro to chemical reactions",
  "url": "https://example.com/chemistry-video.mp4",
  "description": "This video explains the basic concepts of chemical reactions.",
  "adaptive_pathway": {
      "type": None,
      "on_next": None,
  },
}
    
content_data_3 = {
  "type": "drag and drop",
  "title": "2.2 Classification of elements",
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
  },
  "adaptive_pathway": {
      "type": "right and wrong with attempts",
      "on_correct": None,
      "on_incorrect": None,
      "attempts": 2
  }
}

content_data_4 = {
    "type": "multiple choice", 
    "title": "2.1 Chemical molecules",
    "question": "What is the atomic number of carbon?",
    "options": ["6", "8", "12", "14"],
    "correct_answer": "6",
    "adaptive_pathway": {
        "type": "individual answers",
        "pathways": {
            "6": None,
            "8": None,
            "12": None,
            "14": None,
        }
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
        content_res = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=content_data_2)
        content_id = content_res.get_json()["content_id"]
        content_data = get_content_by_id(content_id)

        assert content_res.status_code == 201
        assert content_data.get("type") == "video"
        assert content_data.get("title") == "1.1 Intro to chemical reactions"
        assert content_data.get("tutorial_id") == tute_id
        assert content_data.get("adaptive_pathway").get('type') == None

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
        content_res_1 = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=content_data_1)
        content_id_1 = content_res_1.get_json()["content_id"]
        content_1 = get_content_by_id(content_id_1)

        content_res_2 = client.post(f'/api/tutorial/{tute_id}/content?section=1', headers={'Authorization': f'Bearer {token}'},json=content_data_2)
        content_id_2 = content_res_2.get_json()["content_id"]
        content_2 = get_content_by_id(content_id_2)

        content_res_3 = client.post(f'/api/tutorial/{tute_id}/content?section=2', headers={'Authorization': f'Bearer {token}'},json=content_data_3)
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
        id_1 = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=content_data_3).get_json()["content_id"]
        id_2 = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=content_data_2).get_json()["content_id"]

        adaptive_data = copy.deepcopy(content_data_1)
        adaptive_data["adaptive_pathway"]["on_incorrect"] = id_1
        adaptive_data["adaptive_pathway"]["on_correct"] = id_2


        res = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=adaptive_data)
        obj = get_content_by_id(res.get_json()["content_id"])
        
        assert res.status_code == 201

        assert obj.get("type") == "multiple choice"
        assert obj.get("title") == "2.1 Water"
        assert obj.get("adaptive_pathway").get("on_correct") == id_2
        assert obj.get("adaptive_pathway").get("on_incorrect") == id_1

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

    # test section index errors
    def test_section_index(self, client):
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

        # Section out of range error
        res = client.post(f'/api/tutorial/{tute_id}/content?section=1', headers={'Authorization': f'Bearer {token}'},json=content_data_1)
        assert res.status_code == 400
        assert res.get_json().get("error") == "section index out of range"

        # missing section parameter
        res = client.post(f'/api/tutorial/{tute_id}/content?adaptive_section=0', headers={'Authorization': f'Bearer {token}'},json=content_data_1)
        assert res.status_code == 400
        assert res.get_json().get("error") == "section parameter is required and must be an integer"

class TestGetContent():
    # test a single content object
    def test_get_single_content(self, client):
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
        client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=content_data_1)

        # Get content
        res = client.get(f'/api/tutorial/{tute_id}/content', headers={'Authorization': f'Bearer {token}'})
        content_list = res.get_json()

        assert res.status_code == 200
        assert len(content_list) == 1
        assert content_list[0].get("type") == "multiple choice"

    # test multiple parent content objects 
    def test_get_multiple_content(self, client):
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
        client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=content_data_1)
        client.post(f'/api/tutorial/{tute_id}/content?section=1', headers={'Authorization': f'Bearer {token}'},json=content_data_2)
        client.post(f'/api/tutorial/{tute_id}/content?section=2', headers={'Authorization': f'Bearer {token}'},json=content_data_3)
        # Get content

        res = client.get(f'/api/tutorial/{tute_id}/content', headers={'Authorization': f'Bearer {token}'})
        content_list = res.get_json()

        assert res.status_code == 200
        assert len(content_list) == 3
        assert content_list[0].get("type") == "multiple choice"
        assert content_list[1].get("type") == "video"
        assert content_list[2].get("type") == "drag and drop"

    # test adaptive pathways 
    def test_get_adaptive_pathways(self, client):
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
        client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=content_data_1)
        parent1 = client.post(f'/api/tutorial/{tute_id}/content?section=1', headers={'Authorization': f'Bearer {token}'},json=content_data_2).get_json()["content_id"]
        parent2 = client.post(f'/api/tutorial/{tute_id}/content?section=2', headers={'Authorization': f'Bearer {token}'},json=content_data_4).get_json()["content_id"]

        # create adaptive pathway content
        content1 = {
            "type": "multiple choice",
            "title": "chemical water",
            "question": "What is the chemical symbol for water?",
            "options": ["H2", "O2", "CO2", "H2O"],
            "correct_answer": "H20",
            "adaptive_pathway": {
                "type": None,
                "on_next": None,
            }
        }

        content2 = {
            "type": "multiple choice",
            "title": "Sample 1",
            "question": "Sample 1",
            "options": ["A", "B", "C", "D"],
            "correct_answer": "A",
            "adaptive_pathway": {
                "type": None,
                "on_next": None,
            }
        }
        content3 = {
            "type": "multiple choice",
            "title": "Sample 2",
            "question": "Sample 2",
            "options": ["A", "B", "C", "D"],
            "correct_answer": "C",
            "adaptive_pathway": {
                "type": "right and wrong",
                "on_correct": None, 
                "on_incorrect": None,
            }
        }

        content4 = {
            "type": "multiple choice",
            "title": "Sample 4",
            "question": "Sample 4",
            "options": ["A", "B", "C", "D"],
            "correct_answer": "C",
            "adaptive_pathway": {
                "type": "right and wrong with attempts",
                "on_correct": None,
                "on_incorrect": None,
                "attempts": 2
            }
        }

        content5 = {
            "type": "multiple choice",
            "title": "Sample 3",
            "question": "Sample 3",
            "options": ["A", "B", "C", "D"],
            "correct_answer": "D",
            "adaptive_pathway": {
                "type": "individual answers",
                "pathways": {
                    "A": None,
                    "B": None,
                    "C": None,
                    "D": None,
                }
            }
        }

        id1 = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=content1).get_json()["content_id"]
        id2 = client.post(f'/api/tutorial/{tute_id}/content?section=1', headers={'Authorization': f'Bearer {token}'},json=content2).get_json()["content_id"]
        
        content3["adaptive_pathway"]["on_correct"] = id1
        content3["adaptive_pathway"]["on_incorrect"] = id2
        content4["adaptive_pathway"]["on_correct"] = id1
        content4["adaptive_pathway"]["on_incorrect"] = id2

        id3 = client.post(f'/api/tutorial/{tute_id}/content?section=2', headers={'Authorization': f'Bearer {token}'},json=content3).get_json()["content_id"]
        id4 = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=content4).get_json()["content_id"]

        content5["adaptive_pathway"]["A"] = id1
        content5["adaptive_pathway"]["B"] = id2
        content5["adaptive_pathway"]["C"] = id3
        content5["adaptive_pathway"]["D"] = id4

        id5 = client.post(f'/api/tutorial/{tute_id}/content?section=1', headers={'Authorization': f'Bearer {token}'},json=content5).get_json()["content_id"]

        # Get content
        res = client.get(f'/api/tutorial/{tute_id}/content', headers={'Authorization': f'Bearer {token}'})
        list = res.get_json()

        assert res.status_code == 200
        assert len(list) == 8

        assert list[0].get("title") == "Sample 4"
        assert list[1].get("title") == "Sample 3"
        assert list[2].get("title") == "chemical water"
        assert list[3].get("title") == "Sample 1"
        assert list[4].get("title") == "Sample 2"
        assert list[5].get("title") == "2.1 Water"
        assert list[6].get("title") == "1.1 Intro to chemical reactions"
        assert list[7].get("title") == "2.1 Chemical molecules"

class TestDeleteContent():
    def test_delete_content(self, client):
        reg_res = client.post('/api/auth/register', json=register_data)
        user_id = reg_res.get_json()["user_id"]

        # confirm registration
        client.post(f'/api/auth/confirm/{user_id}')

        # Login with user
        login_res = client.post('/api/auth/login', json=login_data)
        user_id = login_res.get_json()['user_id']
        token = login_res.get_json()['token']

        # Create classroom 
        class_id = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_data).get_json()["classroom_id"]

        # Create tutorial
        tute_id = client.post(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'},json=tutorial_data).get_json()["tutorial_id"]

        # create adaptive pathway content
        content1 = {
            "type": "multiple choice",
            "title": "chemical water",
            "question": "What is the chemical symbol for water?",
            "options": ["H2", "O2", "CO2", "H2O"],
            "correct_answer": "H20",
            "adaptive_pathway": {
                "type": None,
                "on_next": None,
            }
        }

        content2 = {
            "type": "multiple choice",
            "title": "Sample 1",
            "question": "Sample 1",
            "options": ["A", "B", "C", "D"],
            "correct_answer": "A",
            "adaptive_pathway": {
                "type": None,
                "on_next": None,
            }
        }
        content3 = {
            "type": "multiple choice",
            "title": "Sample 2",
            "question": "Sample 2",
            "options": ["A", "B", "C", "D"],
            "correct_answer": "C",
            "adaptive_pathway": {
                "type": "right and wrong",
                "on_correct": None, 
                "on_incorrect": None,
            }
        }

        content4 = {
            "type": "multiple choice",
            "title": "Sample 3",
            "question": "Sample 3",
            "options": ["A", "B", "C", "D"],
            "correct_answer": "D",
            "adaptive_pathway": {
                "type": "individual answers",
                "pathways": {
                    "A": None,
                    "B": None,
                    "C": None,
                    "D": None,
                }
            }
        }

        id1 = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=content1).get_json()["content_id"]
        
        content2["adaptive_pathway"]["on_next"] = id1

        id2 = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=content2).get_json()["content_id"]
        
        content3["adaptive_pathway"]["on_correct"] = id1
        content3["adaptive_pathway"]["on_incorrect"] = id2

        id3 = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=content3).get_json()["content_id"]

        content4["adaptive_pathway"]["pathways"]["A"] = id1
        content4["adaptive_pathway"]["pathways"]["B"] = id2
        content4["adaptive_pathway"]["pathways"]["C"] = id3
        content4["adaptive_pathway"]["pathways"]["D"] = None

        id4 = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=content4).get_json()["content_id"]

        # get tutorial data
        tutorial = client.get(f'/api/tutorials/{tute_id}', headers={'Authorization': f'Bearer {token}'}).get_json()
        assert tutorial.get("order") == [id4, id3, id2, id1]

        # get content data
        res = client.get(f'/api/tutorial/{tute_id}/content', headers={'Authorization': f'Bearer {token}'})
        list = res.get_json()
        assert res.status_code == 200
        assert len(list) == 4
        assert list[0]["adaptive_pathway"]["pathways"]["A"] == id1
        assert list[1]["adaptive_pathway"]["on_correct"] == id1
        assert list[2]["adaptive_pathway"]["on_next"] == id1

        # delete content
        delete_res = client.delete(f'/api/tutorial/{tute_id}/content/{id1}', headers={'Authorization': f'Bearer {token}'})
        assert delete_res.status_code == 200

        # testing content is successfully deleted from database
        new_list = client.get(f'/api/tutorial/{tute_id}/content', headers={'Authorization': f'Bearer {token}'}).get_json()
        assert len(new_list) == 3

        pp(new_list)
        # testing all content pointing to deleted content is updated successfully 
        assert new_list[0]["adaptive_pathway"]["pathways"]["A"] == None
        assert new_list[1]["adaptive_pathway"]["on_correct"] == None
        assert new_list[2]["adaptive_pathway"]["on_next"] == None

        # testing content order is successfully updated
        updated_tute = client.get(f'/api/tutorials/{tute_id}', headers={'Authorization': f'Bearer {token}'}).get_json()
        assert updated_tute.get("order") == [id4, id3, id2]



