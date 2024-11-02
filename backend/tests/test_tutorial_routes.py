from datetime import datetime, timedelta, timezone
from pprint import pp
from server import get_db
from bson import ObjectId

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

classroom_data1 = {
    "name": "Introduction to Chemistry",
    "course_code": "CHEM1234",
    "term": "24T3",
    "colour": "A3D8E6"
}

classroom_data2 = {
    "name": "Introduction to Chemistry",
    "course_code": "CHEM1234",
    "term": "25T1",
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

content_data_1 = {
    "type": "multiple choice", 
    "title": "2.1 Water",
    "question": "What is the chemical symbol for water?",
    "options": ["H2", "O2", "CO2", "H20"],
    "correct_answer": "H20",
    "adaptive_pathway": {
        "type": "correct and incorrect",
        "max_attempts": 1,
        "on_correct": "End", 
        "on_incorrect": "End",
    }
}

content_data_2 = {
    "type": "multiple choice", 
    "title": "Chemistry",
    "question": "What is chemistry?",
    "options": ["A", "B", "C", "D"],
    "correct_answer": "B",
    "adaptive_pathway": {
        "type": "none",
        "max_attempts": 2,
        "on_next": None,
    },
}

content_data_3 = {
    "type": "multiple choice", 
    "title": "2.1 Gas",
    "question": "What is the chemical symbol for water?",
    "options": ["H2", "O2", "CO2", "H20"],
    "correct_answer": "H20",
    "adaptive_pathway": {
        "type": "correct and incorrect",
        "max_attempts": 2,
        "on_correct": None, 
        "on_incorrect": None,
        "attempts": 2
    }
}

content_data_4 = {
    "type": "multiple choice", 
    "title": "Question 5",
    "question": "What is chemistry?",
    "options": ["A", "B", "C", "D"],
    "correct_answer": "B",
    "adaptive_pathway": {
        "type": "none",
        "max_attempts": 1,
        "on_next": None,
    },
}

content_data_5 = {
    "type": "multiple choice", 
    "title": "2.1 Chemical molecules",
    "question": "What is the atomic number of carbon?",
    "options": ["6", "8", "12", "14"],
    "correct_answer": "6",
    "adaptive_pathway": {
        "type": "individual answers",
        "max_attempts": 2,
        "pathways": {
            "6": None,
            "8": None,
            "12": None,
            "14": None,
        }
    }
}


class TestDuplicateTutorial():
    def test_duplicate_tutorial_success(self, client):
        # register user
        register_response = client.post('/api/auth/register', json=register_data)
        user_id = register_response.get_json()["user_id"]  

        # confirm and login
        client.post(f'/api/auth/confirm/{user_id}')
        login_response = client.post('/api/auth/login', json=login_data)
        token = login_response.get_json()['token']

        # create classroom
        class_id1 = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_data1).get_json()["classroom_id"]

        # create tutorial 
        tute_id = client.post(f'/api/classrooms/{class_id1}/tutorials', headers={'Authorization': f'Bearer {token}'},json=tutorial_data).get_json()["tutorial_id"]

        # create content
        id1 = client.post(f'/api/tutorial/{tute_id}/content', headers={'Authorization': f'Bearer {token}'},json=content_data_1).get_json()["content_id"]

        content_data_2["adaptive_pathway"]["on_next"] = id1
        id2 = client.post(f'/api/tutorial/{tute_id}/content', headers={'Authorization': f'Bearer {token}'},json=content_data_2).get_json()["content_id"]

        content_data_3["adaptive_pathway"]["on_correct"] = id1
        content_data_3["adaptive_pathway"]["on_incorrect"] = id2
        id3 = client.post(f'/api/tutorial/{tute_id}/content', headers={'Authorization': f'Bearer {token}'},json=content_data_3).get_json()["content_id"]

        content_data_4["adaptive_pathway"]["on_next"] = id3
        id4 = client.post(f'/api/tutorial/{tute_id}/content', headers={'Authorization': f'Bearer {token}'},json=content_data_4).get_json()["content_id"]

        content_data_5["adaptive_pathway"]["pathways"]["6"] = id1
        content_data_5["adaptive_pathway"]["pathways"]["8"] = id2
        content_data_5["adaptive_pathway"]["pathways"]["12"] = id3
        content_data_5["adaptive_pathway"]["pathways"]["14"] = id4
        id5 = client.post(f'/api/tutorial/{tute_id}/content', headers={'Authorization': f'Bearer {token}'},json=content_data_5).get_json()["content_id"]
        
        # create new classroom
        class_id2 = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_data2).get_json()["classroom_id"]

        # duplicate tutorial
        request_body = {"classroom_id": class_id2}
        res = client.post(f'/api/tutorial/{tute_id}/duplicate', headers={'Authorization': f'Bearer {token}'},json=request_body)
        new_tute_id = res.get_json()["tutorial_id"]

        assert res.status_code == 201

        # get tutorial list for new classroom 
        tutorial_list = client.get(f'/api/classrooms/{class_id2}/tutorials', headers={'Authorization': f'Bearer {token}'}).get_json()
        assert len(tutorial_list) == 1

        assert tutorial_list[0]["tutorial_id"] == new_tute_id

        # get content for new tutorial 
        content_list = client.get(f'/api/tutorial/{new_tute_id}/content', headers={'Authorization': f'Bearer {token}'}).get_json()
        assert len(content_list) == 5

        # verify pathways are maintained
        db = get_db()
        new_content_order = db.tutorials.find_one({"_id": ObjectId(new_tute_id)}).get("order", [])

        assert content_list[0]["adaptive_pathway"]["on_correct"] == "End"
        assert content_list[0]["adaptive_pathway"]["on_incorrect"] == "End"

        assert content_list[1]["adaptive_pathway"]["on_next"] == new_content_order[0]

        assert content_list[2]["adaptive_pathway"]["on_correct"] == new_content_order[0]
        assert content_list[2]["adaptive_pathway"]["on_incorrect"] == new_content_order[1]

        assert content_list[3]["adaptive_pathway"]["on_next"] == new_content_order[2]

        assert content_list[4]["adaptive_pathway"]["pathways"]["6"] == new_content_order[0]
        assert content_list[4]["adaptive_pathway"]["pathways"]["8"] == new_content_order[1]
        assert content_list[4]["adaptive_pathway"]["pathways"]["12"] == new_content_order[2]
        assert content_list[4]["adaptive_pathway"]["pathways"]["14"] == new_content_order[3]

