
from datetime import datetime, timedelta, timezone
import copy
from pprint import pp
from server import get_db
from bson import ObjectId

current_time = datetime.now(timezone.utc)
future_time = current_time + timedelta(weeks=1)

educator_data = {
    "name": "John Doe",
    "email": "z1234567@ad.unsw.edu.au",
    "z_id": 1234567,
    "role": "educator",
    "password": "password123"
}

educator_login = {
    "email": "z1234567@ad.unsw.edu.au",
    "password": "password123" 
}

student1_data = {
    "name": "John Doe",
    "email": "z1111111@ad.unsw.edu.au",
    "z_id": 1111111,
    "role": "student",
    "password": "password123"
}

student1_login = {
    "email": "z1111111@ad.unsw.edu.au",
    "password": "password123" 
}

student2_data = {
    "name": "Adam Tom",
    "email": "z2222222@ad.unsw.edu.au",
    "z_id": 2222222,
    "role": "student",
    "password": "password123"
}

student2_login = {
    "email": "z2222222@ad.unsw.edu.au",
    "password": "password123" 
}

student3_data = {
    "name": "Ben Hunt",
    "email": "z3333333@ad.unsw.edu.au",
    "z_id": 3333333,
    "role": "student",
    "password": "password123"
}

student3_login = {
    "email": "z3333333@ad.unsw.edu.au",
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

question1 = {
    "type": "multiple choice", 
    "title": "question 1",
    "question": "question 1",
    "options": ["A", "B", "C", "D"],
    "correct_answer": "A",
    "adaptive_pathway": {
        "type": "correct and incorrect",
        "max_attempts": 1,
        "on_correct": None, 
        "on_incorrect": None,
    }
}

question2 = {
    "type": "multiple choice", 
    "title": "question 2",
    "question": "question 2",
    "options": ["A", "B", "C", "D"],
    "correct_answer": "B",
    "adaptive_pathway": {
        "type": "none",
        "max_attempts": 2,
        "on_next": None,
    },
}

question3 = {
    "type": "multiple choice", 
    "title": "question 3",
    "question": "question 3",
    "options": ["A", "B", "C", "D"],
    "correct_answer": "B",
    "adaptive_pathway": {
        "type": "individual answers",
        "max_attempts": 1,
        "pathways": {
            "A": None,
            "B": None,
            "C": None,
            "D": None,
        }
    }
}

question4 = {
    "type": "multiple choice", 
    "title": "question 4",
    "question": "question 4",
    "options": ["A", "B", "C", "D"],
    "correct_answer": "D",
    "adaptive_pathway": {
        "type": "none",
        "max_attempts": 1,
        "on_next": "End"
    }
}

question5 = {
    "type": "multiple choice", 
    "title": "question 5",
    "question": "question 5",
    "options": ["A", "B", "C", "D"],
    "correct_answer": "A",
    "adaptive_pathway": {
        "type": "none",
        "max_attempts": 1,
        "on_next": "End",
    },
}

question6 = {
    "type": "multiple choice", 
    "title": "question 6",
    "question": "question 6",
    "options": ["A", "B", "C", "D"],
    "correct_answer": "A",
    "adaptive_pathway": {
        "type": "none",
        "max_attempts": 1,
        "on_next": "End",
    },
}

question7 = {
    "type": "multiple choice", 
    "title": "question 7",
    "question": "question 7",
    "options": ["A", "B", "C", "D"],
    "correct_answer": "A",
    "adaptive_pathway": {
        "type": "none",
        "max_attempts": 1,
        "on_next": "End",
    },
}

question8 = {
    "type": "multiple choice", 
    "title": "question 8",
    "question": "question 8",
    "options": ["A", "B", "C", "D"],
    "correct_answer": "A",
    "adaptive_pathway": {
        "type": "none",
        "max_attempts": 1,
        "on_next": "End",
    },
}

question9 = {
    "type": "content", 
    "title": "video",
    "url": "",
    "adaptive_pathway": {
        "type": "none",
        "max_attempts": 1,
        "on_next": "End",
    },
}


class TestDataRoutes():
    def test_data_summary(self, client):
        # register educator
        educator_id = client.post('/api/auth/register', json=educator_data).get_json()["user_id"]  

        # confirm and login
        client.post(f'/api/auth/confirm/{educator_id}')
        login_response = client.post('/api/auth/login', json=educator_login)
        educator_token = login_response.get_json()['token']

        # create classroom
        class_id = client.post('/api/classroom', headers={'Authorization': f'Bearer {educator_token}'},json=classroom_data).get_json()["classroom_id"]

        # create tutorial 
        tute_id = client.post(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {educator_token}'},json=tutorial_data).get_json()["tutorial_id"]

        # create content
        q1_id = client.post(f'/api/tutorial/{tute_id}/content', headers={'Authorization': f'Bearer {educator_token}'},json=question1).get_json()["content_id"]
        q2_id = client.post(f'/api/tutorial/{tute_id}/content', headers={'Authorization': f'Bearer {educator_token}'},json=question2).get_json()["content_id"]
        q3_id = client.post(f'/api/tutorial/{tute_id}/content', headers={'Authorization': f'Bearer {educator_token}'},json=question3).get_json()["content_id"]
        q4_id = client.post(f'/api/tutorial/{tute_id}/content', headers={'Authorization': f'Bearer {educator_token}'},json=question4).get_json()["content_id"]
        q5_id = client.post(f'/api/tutorial/{tute_id}/content', headers={'Authorization': f'Bearer {educator_token}'},json=question5).get_json()["content_id"]
        q6_id = client.post(f'/api/tutorial/{tute_id}/content', headers={'Authorization': f'Bearer {educator_token}'},json=question6).get_json()["content_id"]
        q7_id = client.post(f'/api/tutorial/{tute_id}/content', headers={'Authorization': f'Bearer {educator_token}'},json=question7).get_json()["content_id"]
        q8_id = client.post(f'/api/tutorial/{tute_id}/content', headers={'Authorization': f'Bearer {educator_token}'},json=question8).get_json()["content_id"]
        q9_id = client.post(f'/api/tutorial/{tute_id}/content', headers={'Authorization': f'Bearer {educator_token}'},json=question9).get_json()["content_id"]
        # change adaptive pathways 
        q1_pathway = {
            "adaptive_pathway": {
                "type": "correct and incorrect",
                "max_attempts": 1,
                "on_correct": q2_id, 
                "on_incorrect": q3_id,
            }
        }

        q2_pathway = {
            "adaptive_pathway": {
                "type": "none",
                "max_attempts": 1,
                "on_next": q4_id,
            },
        }

        q3_pathway = {
            "adaptive_pathway": {
                "type": "individual answers",
                "max_attempts": 1,
                "pathways": {
                    "A": q5_id,
                    "B": q6_id,
                    "C": q7_id,
                    "D": q8_id,
                }
            }
        }

        client.put(f'/api/tutorial/{tute_id}/content/{q1_id}',headers={'Authorization': f'Bearer {educator_token}'}, json=q1_pathway)
        client.put(f'/api/tutorial/{tute_id}/content/{q2_id}',headers={'Authorization': f'Bearer {educator_token}'}, json=q2_pathway)
        client.put(f'/api/tutorial/{tute_id}/content/{q3_id}',headers={'Authorization': f'Bearer {educator_token}'}, json=q3_pathway)

        
        # students register, login and join classroom 
        student1_id = client.post('/api/auth/register', json=student1_data).get_json()["user_id"]  
        student2_id = client.post('/api/auth/register', json=student2_data).get_json()["user_id"]  
        student3_id = client.post('/api/auth/register', json=student3_data).get_json()["user_id"]  
        client.post(f'/api/auth/confirm/{student1_id}')
        client.post(f'/api/auth/confirm/{student2_id}')
        client.post(f'/api/auth/confirm/{student3_id}')
        student1_token = client.post('/api/auth/login', json=student1_login).get_json()["token"]
        student2_token = client.post('/api/auth/login', json=student2_login).get_json()["token"]
        student3_token = client.post('/api/auth/login', json=student3_login).get_json()["token"]

        db = get_db()
        join_code = db.classrooms.find_one({"_id": ObjectId(class_id)}).get("join_code")
        join_request = {"join_code": join_code}
        
        client.put('/api/classrooms/join', headers={'Authorization': f'Bearer {student1_token}'}, json=join_request)
        client.put('/api/classrooms/join', headers={'Authorization': f'Bearer {student2_token}'}, json=join_request)
        client.put('/api/classrooms/join', headers={'Authorization': f'Bearer {student3_token}'}, json=join_request)

        # Student 1 responses
        student1_first = {
            "time_taken": 10,
            "response": "A",
            "attempt": 1
        }

        student1_second = {
            "time_taken": 10,
            "response": "B",
            "attempt": 1
        }

        student1_third = {
            "time_taken": 10,
            "response": "D",
            "attempt": 1
        }

        # student 2 responses
        student2_first = {
            "time_taken": 10,
            "response": "B",
            "attempt": 1
        }

        student2_second = {
            "time_taken": 10,
            "response": "A",
            "attempt": 1
        }

        student2_third = {
            "time_taken": 10,
            "response": "D",
            "attempt": 1
        }

        # student 3 responses
        student3_first = {
            "time_taken": 10,
            "response": "B",
            "attempt": 1
        }

        student3_second = {
            "time_taken": 10,
            "response": "B",
            "attempt": 1
        }

        student3_third = {
            "time_taken": 10,
            "response": "D",
            "attempt": 1
        }
        
        # post student responses
        next_id = client.post(f'/api/tutorial/{tute_id}/content/{q1_id}/response', headers={'Authorization': f'Bearer {student1_token}'},json=student1_first).get_json()["next_id"]
        next_id = client.post(f'/api/tutorial/{tute_id}/content/{next_id}/response', headers={'Authorization': f'Bearer {student1_token}'},json=student1_second).get_json()["next_id"]
        next_id = client.post(f'/api/tutorial/{tute_id}/content/{next_id}/response', headers={'Authorization': f'Bearer {student1_token}'},json=student1_third).get_json()["next_id"]
        client.post(f'/api/tutorial/{tute_id}/content/{q4_id}', headers={'Authorization': f'Bearer {student1_token}'}, json={"state": "complete"})

        next_id = client.post(f'/api/tutorial/{tute_id}/content/{q1_id}/response', headers={'Authorization': f'Bearer {student2_token}'},json=student2_first).get_json()["next_id"]
        next_id = client.post(f'/api/tutorial/{tute_id}/content/{next_id}/response', headers={'Authorization': f'Bearer {student2_token}'},json=student2_second).get_json()["next_id"]
        next_id = client.post(f'/api/tutorial/{tute_id}/content/{next_id}/response', headers={'Authorization': f'Bearer {student2_token}'},json=student2_third).get_json()["next_id"]
        client.post(f'/api/tutorial/{tute_id}/content/{q5_id}', headers={'Authorization': f'Bearer {student2_token}'}, json={"state": "complete"})

        next_id = client.post(f'/api/tutorial/{tute_id}/content/{q1_id}/response', headers={'Authorization': f'Bearer {student3_token}'},json=student3_first).get_json()["next_id"]
        next_id = client.post(f'/api/tutorial/{tute_id}/content/{next_id}/response', headers={'Authorization': f'Bearer {student3_token}'},json=student3_second).get_json()["next_id"]        
        res = client.post(f'/api/tutorial/{tute_id}/content/{q6_id}', headers={'Authorization': f'Bearer {student3_token}'}, json={"state": "in_progress"})

        
        # testing INDIVIDUAL data
        result = client.get(f'/api/classroom/{class_id}/tutorial/{tute_id}/data?view=individual', headers={'Authorization': f'Bearer {educator_token}'})
        data = result.get_json()

        assert result.status_code == 200
        assert len(data) == 3

        assert data[0]["total_responses"] == 3
        assert data[0]["correct_responses"] == 3
        assert data[0]["total_time_taken"] == 30
        assert data[0]["score"] == 100
        assert data[0]["name"] == "John Doe"
        assert data[0]["z_id"] == 1111111
        assert data[0]["state"] == "complete"

        assert data[1]["total_responses"] == 3
        assert data[1]["correct_responses"] == 0
        assert data[1]["total_time_taken"] == 30
        assert data[1]["score"] == 0
        assert data[1]["name"] == "Adam Tom"
        assert data[1]["z_id"] == 2222222
        assert data[1]["state"] == "complete"

        assert data[2]["total_responses"] == 2
        assert data[2]["correct_responses"] == 1
        assert data[2]["total_time_taken"] == 20
        assert data[2]["score"] == 50
        assert data[2]["name"] == "Ben Hunt"
        assert data[2]["z_id"] == 3333333
        assert data[2]["state"] == "in_progress"

        # testing SUMMARY data
        result = client.get(f'/api/classroom/{class_id}/tutorial/{tute_id}/data?view=summary', headers={'Authorization': f'Bearer {educator_token}'})
        data = result.get_json()

        assert result.status_code == 200
        assert len(data) == 8

        assert data[0]["correct_responses"] == 1
        assert data[0]["total_responses"] == 3
        assert data[0]["correct_response_percentage"] == 33
        assert data[0]["attempt_percentage"] == 100
        assert data[0]["average_time_taken"] == 10
        assert data[0]["title"] == "question 1"

        assert data[1]["correct_responses"] == 1
        assert data[1]["total_responses"] == 1
        assert data[1]["correct_response_percentage"] == 100
        assert data[1]["attempt_percentage"] == 33
        assert data[1]["average_time_taken"] == 10
        assert data[1]["title"] == "question 2"

        assert data[2]["correct_responses"] == 1
        assert data[2]["total_responses"] == 2
        assert data[2]["correct_response_percentage"] == 50
        assert data[2]["attempt_percentage"] == 67
        assert data[2]["average_time_taken"] == 10
        assert data[2]["title"] == "question 3"

        assert data[3]["correct_responses"] == 1
        assert data[3]["total_responses"] == 1
        assert data[3]["correct_response_percentage"] == 100
        assert data[3]["attempt_percentage"] == 33
        assert data[3]["average_time_taken"] == 10
        assert data[3]["title"] == "question 4"

        assert data[4]["correct_responses"] == 0
        assert data[4]["total_responses"] == 1
        assert data[4]["correct_response_percentage"] == 0
        assert data[4]["attempt_percentage"] == 33
        assert data[4]["average_time_taken"] == 10
        assert data[4]["title"] == "question 5"

        assert data[5]["correct_responses"] == 0
        assert data[5]["total_responses"] == 0
        assert data[5]["correct_response_percentage"] == 0
        assert data[5]["attempt_percentage"] == 0
        assert data[5]["average_time_taken"] == 0
        assert data[5]["title"] == "question 6"

        assert data[6]["correct_responses"] == 0
        assert data[6]["total_responses"] == 0
        assert data[6]["correct_response_percentage"] == 0
        assert data[6]["attempt_percentage"] == 0
        assert data[6]["average_time_taken"] == 0
        assert data[6]["title"] == "question 7"

        assert data[7]["correct_responses"] == 0
        assert data[7]["total_responses"] == 0
        assert data[7]["correct_response_percentage"] == 0
        assert data[7]["attempt_percentage"] == 0
        assert data[7]["average_time_taken"] == 0
        assert data[7]["title"] == "question 8"

