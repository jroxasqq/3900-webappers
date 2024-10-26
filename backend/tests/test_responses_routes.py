from datetime import datetime, timedelta, timezone
import copy
from pprint import pp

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
        "type": "right or wrong",
        "max_attempts": 1,
        "on_correct": None, 
        "on_incorrect": None,
    }
}

content_data_2 = {
    "type": "multiple choice", 
    "title": "Chemistry",
    "question": "What is chemistry?",
    "options": ["A", "B", "C", "D"],
    "correct_answer": "B",
    "adaptive_pathway": {
        "type": None,
        "max_attempts": 2,
        "on_next": None,
    },
}

content_data_3 = {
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

content_data_4 = {
    "type": "multiple choice", 
    "title": "2.1 Gas",
    "question": "What is the chemical symbol for water?",
    "options": ["H2", "O2", "CO2", "H20"],
    "correct_answer": "H20",
    "adaptive_pathway": {
        "type": "right or wrong",
        "max_attempts": 2,
        "on_correct": None, 
        "on_incorrect": None,
        "attempts": 2
    }
}

content_data_5 = {
    "type": "multiple choice", 
    "title": "Question 5",
    "question": "What is chemistry?",
    "options": ["A", "B", "C", "D"],
    "correct_answer": "B",
    "adaptive_pathway": {
        "type": None,
        "max_attempts": 1,
        "on_next": None,
    },
}

class TestCreateResponse():
    def test_create_response_no_adaptive(self, client):
        # register user
        register_response = client.post('/api/auth/register', json=register_data)
        user_id = register_response.get_json()["user_id"]  

        # confirm and login
        client.post(f'/api/auth/confirm/{user_id}')
        login_response = client.post('/api/auth/login', json=login_data)
        token = login_response.get_json()['token']

        # create classroom
        class_id = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_data).get_json()["classroom_id"]

        # create tutorial 
        tute_id = client.post(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'},json=tutorial_data).get_json()["tutorial_id"]

        # create content
        next_id = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=content_data_3).get_json()["content_id"]
        content = copy.deepcopy(content_data_2)
        content["adaptive_pathway"]["on_next"] = next_id
        cur_id = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=content).get_json()["content_id"]

        # Response object
        first_attempt_incorrect = {
            "time_taken": 33,
            "is_correct": False,
            "response": "A",
            "attempt": 1
        }
        first_attempt_correct = {
            "time_taken": 33,
            "is_correct": True,
            "response": "B",
            "attempt": 1
        }
        second_attempt_incorrect = {
            "time_taken": 33,
            "is_correct": False,
            "response": "A",
            "attempt": 2
        }
        second_attempt_correct = {
            "time_taken": 33,
            "is_correct": True,
            "response": "B",
            "attempt": 2
        }

        res1 = client.post(f'/api/tutorial/{tute_id}/content/{cur_id}/response', headers={'Authorization': f'Bearer {token}'},json=first_attempt_incorrect)
        assert res1.status_code == 201
        assert res1.get_json()["next_id"] == cur_id

        res2 = client.post(f'/api/tutorial/{tute_id}/content/{cur_id}/response', headers={'Authorization': f'Bearer {token}'},json=first_attempt_correct)
        assert res2.status_code == 201
        assert res2.get_json()["next_id"] == next_id

        res3 = client.post(f'/api/tutorial/{tute_id}/content/{cur_id}/response', headers={'Authorization': f'Bearer {token}'},json=second_attempt_incorrect)
        assert res3.status_code == 201
        assert res3.get_json()["next_id"] == next_id

        res4 = client.post(f'/api/tutorial/{tute_id}/content/{cur_id}/response', headers={'Authorization': f'Bearer {token}'},json=second_attempt_correct)
        assert res4.status_code == 201
        assert res4.get_json()["next_id"] == next_id

    def test_response_on_right_wrong_type(self, client):
        # register user
        register_response = client.post('/api/auth/register', json=register_data)
        user_id = register_response.get_json()["user_id"]  

        # confirm and login
        client.post(f'/api/auth/confirm/{user_id}')
        login_response = client.post('/api/auth/login', json=login_data)
        token = login_response.get_json()['token']

        # create classroom
        class_id = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_data).get_json()["classroom_id"]

        # create tutorial 
        tute_id = client.post(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'},json=tutorial_data).get_json()["tutorial_id"]

        # create content
        on_correct_id = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=content_data_2).get_json()["content_id"]
        on_incorrect_id = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=content_data_4).get_json()["content_id"]
        content = copy.deepcopy(content_data_1)
        content["adaptive_pathway"]["on_correct"] = on_correct_id
        content["adaptive_pathway"]["on_incorrect"] = on_incorrect_id
        cur_id = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=content).get_json()["content_id"]

        # Response object
        incorrect_response = {
            "time_taken": 40,
            "is_correct": False,
            "response": "H2",
            "attempt": 1
        }

        correct_response = {
            "time_taken": 40,
            "is_correct": True,
            "response": "H20",
            "attempt": 1
        }

        incorrect = client.post(f'/api/tutorial/{tute_id}/content/{cur_id}/response', headers={'Authorization': f'Bearer {token}'},json=incorrect_response)
        assert incorrect.status_code == 201
        assert incorrect.get_json()["next_id"] == on_incorrect_id

        correct = client.post(f'/api/tutorial/{tute_id}/content/{cur_id}/response', headers={'Authorization': f'Bearer {token}'},json=correct_response)
        assert correct.status_code == 201
        assert correct.get_json()["next_id"] == on_correct_id

    
    def test_response_on_right_wrong_with_attempts(self, client):
        # register user
        register_response = client.post('/api/auth/register', json=register_data)
        user_id = register_response.get_json()["user_id"]  

        # confirm and login
        client.post(f'/api/auth/confirm/{user_id}')
        login_response = client.post('/api/auth/login', json=login_data)
        token = login_response.get_json()['token']

        # create classroom
        class_id = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_data).get_json()["classroom_id"]

        # create tutorial 
        tute_id = client.post(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'},json=tutorial_data).get_json()["tutorial_id"]

        # create content
        on_correct_id = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=content_data_1).get_json()["content_id"]
        on_incorrect_id = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=content_data_2).get_json()["content_id"]
        content = copy.deepcopy(content_data_4)
        content["adaptive_pathway"]["on_correct"] = on_correct_id
        content["adaptive_pathway"]["on_incorrect"] = on_incorrect_id
        cur_id = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=content).get_json()["content_id"]

        # Response objects
        incorrect_first_response = {
            "time_taken": 40,
            "is_correct": False,
            "response": "H2",
            "attempt": 1
        }

        correct_first_response = {
            "time_taken": 40,
            "is_correct": True,
            "response": "H20",
            "attempt": 1
        }

        incorrect_second_response = {
            "time_taken": 40,
            "is_correct": False,
            "response": "H2",
            "attempt": 2
        }

        correct_second_response = {
            "time_taken": 40,
            "is_correct": True,
            "response": "H20",
            "attempt": 2
        }

        incorrect_first = client.post(f'/api/tutorial/{tute_id}/content/{cur_id}/response', headers={'Authorization': f'Bearer {token}'},json=incorrect_first_response)
        assert incorrect_first.status_code == 201
        assert incorrect_first.get_json()["next_id"] == cur_id

        correct_first = client.post(f'/api/tutorial/{tute_id}/content/{cur_id}/response', headers={'Authorization': f'Bearer {token}'},json=correct_first_response)
        assert correct_first.status_code == 201
        assert correct_first.get_json()["next_id"] == on_correct_id

        incorrect_second = client.post(f'/api/tutorial/{tute_id}/content/{cur_id}/response', headers={'Authorization': f'Bearer {token}'},json=incorrect_second_response)
        assert incorrect_second.status_code == 201
        assert incorrect_second.get_json()["next_id"] == on_incorrect_id

        correct_second = client.post(f'/api/tutorial/{tute_id}/content/{cur_id}/response', headers={'Authorization': f'Bearer {token}'},json=correct_second_response)
        assert correct_second.status_code == 201
        assert correct_second.get_json()["next_id"] == on_correct_id
    
    def test_response_on_individual_answers(self, client):
        # register user
        register_response = client.post('/api/auth/register', json=register_data)
        user_id = register_response.get_json()["user_id"]  

        # confirm and login
        client.post(f'/api/auth/confirm/{user_id}')
        login_response = client.post('/api/auth/login', json=login_data)
        token = login_response.get_json()['token']

        # create classroom
        class_id = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_data).get_json()["classroom_id"]

        # create tutorial 
        tute_id = client.post(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'},json=tutorial_data).get_json()["tutorial_id"]

        # create content
        A_pathway = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=content_data_1).get_json()["content_id"]
        B_pathway = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=content_data_2).get_json()["content_id"]
        C_pathway = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=content_data_4).get_json()["content_id"]
        D_pathway = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=content_data_5).get_json()["content_id"]
        content = copy.deepcopy(content_data_3)
        content["adaptive_pathway"]["pathways"]["6"] = A_pathway
        content["adaptive_pathway"]["pathways"]["8"] = B_pathway
        content["adaptive_pathway"]["pathways"]["12"] = C_pathway
        content["adaptive_pathway"]["pathways"]["14"] = D_pathway
        cur_id = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=content).get_json()["content_id"]

        # Response objects
        correct_response = {
            "time_taken": 40,
            "is_correct": True,
            "response": "6",
            "attempt": 1
        }

        incorrect_response_1 = {
            "time_taken": 40,
            "is_correct": False,
            "response": "8",
            "attempt": 2
        }

        incorrect_response_2 = {
            "time_taken": 40,
            "is_correct": False,
            "response": "12",
            "attempt": 2
        }

        incorrect_response_3 = {
            "time_taken": 40,
            "is_correct": False,
            "response": "14",
            "attempt": 2
        }

        first_attempt_incorrect = {
            "time_taken": 40,
            "is_correct": False,
            "response": "14",
            "attempt": 1
        }

        correct = client.post(f'/api/tutorial/{tute_id}/content/{cur_id}/response', headers={'Authorization': f'Bearer {token}'},json=correct_response)
        assert correct.status_code == 201
        assert correct.get_json()["next_id"] == A_pathway

        incorrect_1 = client.post(f'/api/tutorial/{tute_id}/content/{cur_id}/response', headers={'Authorization': f'Bearer {token}'},json=incorrect_response_1)
        assert incorrect_1.status_code == 201
        assert incorrect_1.get_json()["next_id"] == B_pathway

        incorrect_2 = client.post(f'/api/tutorial/{tute_id}/content/{cur_id}/response', headers={'Authorization': f'Bearer {token}'},json=incorrect_response_2)
        assert incorrect_2.status_code == 201
        assert incorrect_2.get_json()["next_id"] == C_pathway

        incorrect_3 = client.post(f'/api/tutorial/{tute_id}/content/{cur_id}/response', headers={'Authorization': f'Bearer {token}'},json=incorrect_response_3)
        assert incorrect_3.status_code == 201
        assert incorrect_3.get_json()["next_id"] == D_pathway

        first_attempt = client.post(f'/api/tutorial/{tute_id}/content/{cur_id}/response', headers={'Authorization': f'Bearer {token}'},json=first_attempt_incorrect)
        assert first_attempt.status_code == 201
        assert first_attempt.get_json()["next_id"] == cur_id

class TestGetResponse():
    def test_get_response_basic(self, client):
        question_1 = {
            "type": "multiple choice", 
            "title": "question 1",
            "question": "question 1",
            "options": ["A", "B", "C", "D"],
            "correct_answer": "A",
            "adaptive_pathway": {
                "type": None,
                "max_attempts": 1,
                "on_next": None
            }
        }   

        question_2 = {
            "type": "multiple choice", 
            "title": "question 2",
            "question": "question 2",
            "options": ["A", "B", "C", "D"],
            "correct_answer": "A",
            "adaptive_pathway": {
                "type": None,
                "max_attempts": 1,
                "on_next": None
            }
        }  

        question_3 = {
            "type": "multiple choice", 
            "title": "question 3",
            "question": "question 3",
            "options": ["A", "B", "C", "D"],
            "correct_answer": "A",
            "adaptive_pathway": {
                "type": None,
                "max_attempts": 1,
                "on_next": None
            }
        }  

        question_4 = {
            "type": "multiple choice", 
            "title": "question 4",
            "question": "question 4",
            "options": ["A", "B", "C", "D"],
            "correct_answer": "A",
            "adaptive_pathway": {
                "type": None,
                "max_attempts": 1,
                "on_next": None
            }
        }  
    
        question_5 = {
            "type": "multiple choice", 
            "title": "question 5",
            "question": "question 5",
            "options": ["A", "B", "C", "D"],
            "correct_answer": "A",
            "adaptive_pathway": {
                "type": None,
                "max_attempts": 1,
                "on_next": None
            }
        }  

        # register user
        register_response = client.post('/api/auth/register', json=register_data)
        user_id = register_response.get_json()["user_id"]  

        # confirm and login
        client.post(f'/api/auth/confirm/{user_id}')
        login_response = client.post('/api/auth/login', json=login_data)
        token = login_response.get_json()['token']

        # create classroom
        class_id = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_data).get_json()["classroom_id"]

        # create tutorial 
        tute_id = client.post(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'},json=tutorial_data).get_json()["tutorial_id"]

        # create content
        q5_id = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=question_5).get_json()["content_id"]
        question_4["adaptive_pathway"]["on_next"] = q5_id
        q4_id = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=question_4).get_json()["content_id"]
        question_3["adaptive_pathway"]["on_next"] = q4_id
        q3_id = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=question_3).get_json()["content_id"]
        question_2["adaptive_pathway"]["on_next"] = q3_id
        q2_id = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=question_2).get_json()["content_id"]
        question_1["adaptive_pathway"]["on_next"] = q2_id
        q1_id = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=question_1).get_json()["content_id"]

        response1 = {
            "time_taken": 10,
            "is_correct": True,
            "response": "A",
            "attempt": 1
        }

        response2 = {
            "time_taken": 20,
            "is_correct": False,
            "response": "D",
            "attempt": 1
        }

        response3 = {
            "time_taken": 30,
            "is_correct": True,
            "response": "A",
            "attempt": 1
        }

        response4 = {
            "time_taken": 40,
            "is_correct": False,
            "response": "C",
            "attempt": 1
        }
    
        response5 = {
            "time_taken": 50,
            "is_correct": False,
            "response": "B",
            "attempt": 1
        }

        client.post(f'/api/tutorial/{tute_id}/content/{q1_id}/response', headers={'Authorization': f'Bearer {token}'},json=response1)
        client.post(f'/api/tutorial/{tute_id}/content/{q2_id}/response', headers={'Authorization': f'Bearer {token}'},json=response2)
        client.post(f'/api/tutorial/{tute_id}/content/{q3_id}/response', headers={'Authorization': f'Bearer {token}'},json=response3)
        client.post(f'/api/tutorial/{tute_id}/content/{q4_id}/response', headers={'Authorization': f'Bearer {token}'},json=response4)
        client.post(f'/api/tutorial/{tute_id}/content/{q5_id}/response', headers={'Authorization': f'Bearer {token}'},json=response5)

        res = client.get(f'/api/tutorial/{tute_id}/content/response', headers={'Authorization': f'Bearer {token}'})

        assert res.status_code == 200
        list = res.get_json()

        assert len(list) == 5
        assert list[q1_id]["time_taken"] == 10
        assert list[q1_id]["is_correct"] == True

        assert list[q2_id]["time_taken"] == 20
        assert list[q2_id]["is_correct"] == False

        assert list[q3_id]["time_taken"] == 30
        assert list[q3_id]["is_correct"] == True

        assert list[q4_id]["time_taken"] == 40
        assert list[q4_id]["is_correct"] == False

        assert list[q5_id]["time_taken"] == 50
        assert list[q5_id]["is_correct"] == False






    def test_get_response_missing_responses(self, client):
        question_1 = {
            "type": "multiple choice", 
            "title": "question 1",
            "question": "question 1",
            "options": ["A", "B", "C", "D"],
            "correct_answer": "A",
            "adaptive_pathway": {
                "type": None,
                "max_attempts": 1,
                "on_next": None
            }
        }   

        question_2 = {
            "type": "multiple choice", 
            "title": "question 2",
            "question": "question 2",
            "options": ["A", "B", "C", "D"],
            "correct_answer": "A",
            "adaptive_pathway": {
                "type": None,
                "max_attempts": 1,
                "on_next": None
            }
        }  

        question_3 = {
            "type": "multiple choice", 
            "title": "question 3",
            "question": "question 3",
            "options": ["A", "B", "C", "D"],
            "correct_answer": "A",
            "adaptive_pathway": {
                "type": None,
                "max_attempts": 1,
                "on_next": None
            }
        }  

        question_4 = {
            "type": "multiple choice", 
            "title": "question 4",
            "question": "question 4",
            "options": ["A", "B", "C", "D"],
            "correct_answer": "A",
            "adaptive_pathway": {
                "type": None,
                "max_attempts": 1,
                "on_next": None
            }
        }  
    
        question_5 = {
            "type": "multiple choice", 
            "title": "question 5",
            "question": "question 5",
            "options": ["A", "B", "C", "D"],
            "correct_answer": "A",
            "adaptive_pathway": {
                "type": None,
                "max_attempts": 1,
                "on_next": None
            }
        }  

        # register user
        register_response = client.post('/api/auth/register', json=register_data)
        user_id = register_response.get_json()["user_id"]  

        # confirm and login
        client.post(f'/api/auth/confirm/{user_id}')
        login_response = client.post('/api/auth/login', json=login_data)
        token = login_response.get_json()['token']

        # create classroom
        class_id = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_data).get_json()["classroom_id"]

        # create tutorial 
        tute_id = client.post(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'},json=tutorial_data).get_json()["tutorial_id"]

        # create content
        q5_id = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=question_5).get_json()["content_id"]
        question_4["adaptive_pathway"]["on_next"] = q5_id
        q4_id = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=question_4).get_json()["content_id"]
        question_3["adaptive_pathway"]["on_next"] = q4_id
        q3_id = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=question_3).get_json()["content_id"]
        question_2["adaptive_pathway"]["on_next"] = q3_id
        q2_id = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=question_2).get_json()["content_id"]
        question_1["adaptive_pathway"]["on_next"] = q2_id
        q1_id = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=question_1).get_json()["content_id"]

        response2 = {
            "time_taken": 20,
            "is_correct": False,
            "response": "D",
            "attempt": 1
        }

        response3 = {
            "time_taken": 30,
            "is_correct": True,
            "response": "A",
            "attempt": 1
        }

        response4 = {
            "time_taken": 40,
            "is_correct": False,
            "response": "C",
            "attempt": 1
        }
    
        client.post(f'/api/tutorial/{tute_id}/content/{q2_id}/response', headers={'Authorization': f'Bearer {token}'},json=response2)
        client.post(f'/api/tutorial/{tute_id}/content/{q3_id}/response', headers={'Authorization': f'Bearer {token}'},json=response3)
        client.post(f'/api/tutorial/{tute_id}/content/{q4_id}/response', headers={'Authorization': f'Bearer {token}'},json=response4)

        res = client.get(f'/api/tutorial/{tute_id}/content/response', headers={'Authorization': f'Bearer {token}'})

        assert res.status_code == 200
        list = res.get_json()

        assert len(list) == 5
        assert list[q1_id] == None

        assert list[q2_id]["time_taken"] == 20
        assert list[q2_id]["is_correct"] == False

        assert list[q3_id]["time_taken"] == 30
        assert list[q3_id]["is_correct"] == True

        assert list[q4_id]["time_taken"] == 40
        assert list[q4_id]["is_correct"] == False

        assert list[q5_id] == None

    def test_get_response_multiple_attempts_(self, client):
        question_1 = {
            "type": "multiple choice", 
            "title": "question 1",
            "question": "question 1",
            "options": ["A", "B", "C", "D"],
            "correct_answer": "A",
            "adaptive_pathway": {
                "type": None,
                "max_attempts": 1,
                "on_next": None
            }
        }   

        question_2 = {
            "type": "multiple choice", 
            "title": "question 2",
            "question": "question 2",
            "options": ["A", "B", "C", "D"],
            "correct_answer": "A",
            "adaptive_pathway": {
                "type": None,
                "max_attempts": 1,
                "on_next": None
            }
        }  

        question_3 = {
            "type": "multiple choice", 
            "title": "question 3",
            "question": "question 3",
            "options": ["A", "B", "C", "D"],
            "correct_answer": "A",
            "adaptive_pathway": {
                "type": None,
                "max_attempts": 1,
                "on_next": None
            }
        }  

        question_4 = {
            "type": "multiple choice", 
            "title": "question 4",
            "question": "question 4",
            "options": ["A", "B", "C", "D"],
            "correct_answer": "A",
            "adaptive_pathway": {
                "type": None,
                "max_attempts": 1,
                "on_next": None
            }
        }  
    
        question_5 = {
            "type": "multiple choice", 
            "title": "question 5",
            "question": "question 5",
            "options": ["A", "B", "C", "D"],
            "correct_answer": "A",
            "adaptive_pathway": {
                "type": None,
                "max_attempts": 1,
                "on_next": None
            }
        }  

        # register user
        register_response = client.post('/api/auth/register', json=register_data)
        user_id = register_response.get_json()["user_id"]  

        # confirm and login
        client.post(f'/api/auth/confirm/{user_id}')
        login_response = client.post('/api/auth/login', json=login_data)
        token = login_response.get_json()['token']

        # create classroom
        class_id = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_data).get_json()["classroom_id"]

        # create tutorial 
        tute_id = client.post(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'},json=tutorial_data).get_json()["tutorial_id"]

        # create content
        q5_id = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=question_5).get_json()["content_id"]
        question_4["adaptive_pathway"]["on_next"] = q5_id
        q4_id = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=question_4).get_json()["content_id"]
        question_3["adaptive_pathway"]["on_next"] = q4_id
        q3_id = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=question_3).get_json()["content_id"]
        question_2["adaptive_pathway"]["on_next"] = q3_id
        q2_id = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=question_2).get_json()["content_id"]
        question_1["adaptive_pathway"]["on_next"] = q2_id
        q1_id = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=question_1).get_json()["content_id"]

        response1 = {
            "time_taken": 10,
            "is_correct": True,
            "response": "A",
            "attempt": 1
        }

        response2 = {
            "time_taken": 20,
            "is_correct": False,
            "response": "D",
            "attempt": 1
        }

        response3 = {
            "time_taken": 30,
            "is_correct": True,
            "response": "A",
            "attempt": 1
        }

        response4 = {
            "time_taken": 40,
            "is_correct": False,
            "response": "C",
            "attempt": 1
        }
    
        response5 = {
            "time_taken": 50,
            "is_correct": False,
            "response": "B",
            "attempt": 1
        }

        client.post(f'/api/tutorial/{tute_id}/content/{q2_id}/response', headers={'Authorization': f'Bearer {token}'},json=response1)
        client.post(f'/api/tutorial/{tute_id}/content/{q2_id}/response', headers={'Authorization': f'Bearer {token}'},json=response2)
        client.post(f'/api/tutorial/{tute_id}/content/{q3_id}/response', headers={'Authorization': f'Bearer {token}'},json=response3)
        client.post(f'/api/tutorial/{tute_id}/content/{q4_id}/response', headers={'Authorization': f'Bearer {token}'},json=response4)
        client.post(f'/api/tutorial/{tute_id}/content/{q4_id}/response', headers={'Authorization': f'Bearer {token}'},json=response5)

        res = client.get(f'/api/tutorial/{tute_id}/content/response', headers={'Authorization': f'Bearer {token}'})

        assert res.status_code == 200
        list = res.get_json()

        assert len(list) == 5
        assert list[q1_id] == None

        assert list[q2_id]["time_taken"] == 20
        assert list[q2_id]["is_correct"] == False

        assert list[q3_id]["time_taken"] == 30
        assert list[q3_id]["is_correct"] == True

        assert list[q4_id]["time_taken"] == 50
        assert list[q4_id]["is_correct"] == False

        assert list[q5_id] == None

        client.post(f'/api/tutorial/{tute_id}/content/{q1_id}/response', headers={'Authorization': f'Bearer {token}'},json=response5)
        client.post(f'/api/tutorial/{tute_id}/content/{q2_id}/response', headers={'Authorization': f'Bearer {token}'},json=response5)
        client.post(f'/api/tutorial/{tute_id}/content/{q3_id}/response', headers={'Authorization': f'Bearer {token}'},json=response5)
        client.post(f'/api/tutorial/{tute_id}/content/{q4_id}/response', headers={'Authorization': f'Bearer {token}'},json=response5)
        client.post(f'/api/tutorial/{tute_id}/content/{q5_id}/response', headers={'Authorization': f'Bearer {token}'},json=response5)

        res = client.get(f'/api/tutorial/{tute_id}/content/response', headers={'Authorization': f'Bearer {token}'})
        list = res.get_json()


        assert list[q1_id]["time_taken"] == 50
        assert list[q2_id]["is_correct"] == False

        assert list[q3_id]["time_taken"] == 50
        assert list[q3_id]["is_correct"] == False

        assert list[q4_id]["time_taken"] == 50
        assert list[q4_id]["is_correct"] == False

        assert list[q4_id]["time_taken"] == 50
        assert list[q4_id]["is_correct"] == False

        assert list[q4_id]["time_taken"] == 50
        assert list[q4_id]["is_correct"] == False

    def test_get_response_adaptive_pathways(self, client):
        question_1 = {
            "type": "multiple choice", 
            "title": "question 1",
            "question": "question 1",
            "options": ["A", "B", "C", "D"],
            "correct_answer": "A",
            "adaptive_pathway": {
                "type": None,
                "max_attempts": 1,
                "on_next": None
            }
        }   

        question_2 = {
            "type": "multiple choice", 
            "title": "question 2",
            "question": "question 2",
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

        question_3 = {
            "type": "multiple choice", 
            "title": "question 3",
            "question": "question 3",
            "options": ["A", "B", "C", "D"],
            "correct_answer": "A",
            "adaptive_pathway": {
                "type": None,
                "max_attempts": 1,
                "on_next": None
            }
        }  

        question_4 = {
            "type": "multiple choice", 
            "title": "question 4",
            "question": "question 4",
            "options": ["A", "B", "C", "D"],
            "correct_answer": "A",
            "adaptive_pathway": {
                "type": None,
                "max_attempts": 1,
                "on_next": None
            }
        }  
    
        question_5 = {
            "type": "multiple choice", 
            "title": "question 5",
            "question": "question 5",
            "options": ["A", "B", "C", "D"],
            "correct_answer": "A",
            "adaptive_pathway": {
                "type": None,
                "max_attempts": 1,
                "on_next": None
            }
        }  

        question_6 = {
            "type": "multiple choice", 
            "title": "question 6",
            "question": "question 6",
            "options": ["A", "B", "C", "D"],
            "correct_answer": "A",
            "adaptive_pathway": {
                "type": "right or wrong",
                "max_attempts": 1,
                "on_next": None
            }
        }  

        question_7 = {
            "type": "multiple choice", 
            "title": "question 6",
            "question": "question 6",
            "options": ["A", "B", "C", "D"],
            "correct_answer": "A",
            "adaptive_pathway": {
                "type": None,
                "max_attempts": 1,
                "on_next": None
            }
        }  

        # register user
        register_response = client.post('/api/auth/register', json=register_data)
        user_id = register_response.get_json()["user_id"]  

        # confirm and login
        client.post(f'/api/auth/confirm/{user_id}')
        login_response = client.post('/api/auth/login', json=login_data)
        token = login_response.get_json()['token']

        # create classroom
        class_id = client.post('/api/classroom', headers={'Authorization': f'Bearer {token}'},json=classroom_data).get_json()["classroom_id"]

        # create tutorial 
        tute_id = client.post(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'},json=tutorial_data).get_json()["tutorial_id"]

        # create content
        q7_id = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=question_7).get_json()["content_id"]
        question_6["adaptive_pathway"]["on_incorrect"] = q7_id

        q6_id = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=question_6).get_json()["content_id"]
        q5_id = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=question_5).get_json()["content_id"]
        q4_id = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=question_4).get_json()["content_id"]
        q3_id = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=question_3).get_json()["content_id"]

        question_2["adaptive_pathway"]["pathways"]["A"] = q3_id
        question_2["adaptive_pathway"]["pathways"]["B"] = q4_id
        question_2["adaptive_pathway"]["pathways"]["C"] = q5_id
        question_2["adaptive_pathway"]["pathways"]["D"] = q6_id

        q2_id = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=question_2).get_json()["content_id"]
        question_1["adaptive_pathway"]["on_next"] = q2_id

        q1_id = client.post(f'/api/tutorial/{tute_id}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=question_1).get_json()["content_id"]

        first_path_1 = {
            "time_taken": 10,
            "is_correct": True,
            "response": "A",
            "attempt": 1
        }

        first_path_2 = {
            "time_taken": 20,
            "is_correct": False,
            "response": "A",
            "attempt": 1
        }

        first_path_3 = {
            "time_taken": 30,
            "is_correct": True,
            "response": "A",
            "attempt": 1
        }

        second_path_1 = {
            "time_taken": 40,
            "is_correct": False,
            "response": "C",
            "attempt": 1
        }
    
        second_path_2 = {
            "time_taken": 50,
            "is_correct": False,
            "response": "C",
            "attempt": 1
        }

        second_path_3 = {
            "time_taken": 60,
            "is_correct": False,
            "response": "B",
            "attempt": 1
        }

        third_path_1 = {
            "time_taken": 40,
            "is_correct": False,
            "response": "C",
            "attempt": 1
        }
    
        third_path_2 = {
            "time_taken": 50,
            "is_correct": False,
            "response": "D",
            "attempt": 1
        }

        third_path_3 = {
            "time_taken": 60,
            "is_correct": False,
            "response": "B",
            "attempt": 1
        }

        third_path_4 = {
            "time_taken": 70,
            "is_correct": False,
            "response": "B",
            "attempt": 1
        }

        # Testing first pathway
        next_id1 = client.post(f'/api/tutorial/{tute_id}/content/{q1_id}/response', headers={'Authorization': f'Bearer {token}'},json=first_path_1).get_json()["next_id"]
        next_id2 = client.post(f'/api/tutorial/{tute_id}/content/{next_id1}/response', headers={'Authorization': f'Bearer {token}'},json=first_path_2).get_json()["next_id"]
        next_id3 = client.post(f'/api/tutorial/{tute_id}/content/{next_id2}/response', headers={'Authorization': f'Bearer {token}'},json=first_path_3).get_json()["next_id"]

        res = client.get(f'/api/tutorial/{tute_id}/content/response', headers={'Authorization': f'Bearer {token}'})
        list = res.get_json()

        assert len(list) == 7
        assert list[q1_id]["time_taken"] == 10
        assert list[q1_id]["is_correct"] == True

        assert list[q2_id]["time_taken"] == 20
        assert list[q2_id]["is_correct"] == False

        assert list[q3_id]["time_taken"] == 30
        assert list[q3_id]["is_correct"] == True

        # Testing second pathway
        next_id1 = client.post(f'/api/tutorial/{tute_id}/content/{q1_id}/response', headers={'Authorization': f'Bearer {token}'},json=second_path_1).get_json()["next_id"]
        next_id2 = client.post(f'/api/tutorial/{tute_id}/content/{next_id1}/response', headers={'Authorization': f'Bearer {token}'},json=second_path_2).get_json()["next_id"]
        next_id3 = client.post(f'/api/tutorial/{tute_id}/content/{next_id2}/response', headers={'Authorization': f'Bearer {token}'},json=second_path_3).get_json()["next_id"]

        res = client.get(f'/api/tutorial/{tute_id}/content/response', headers={'Authorization': f'Bearer {token}'})
        list = res.get_json()

        assert len(list) == 7
        assert list[q1_id]["time_taken"] == 40
        assert list[q1_id]["is_correct"] == False

        assert list[q2_id]["time_taken"] == 50
        assert list[q2_id]["is_correct"] == False

        assert list[q5_id]["time_taken"] == 60
        assert list[q5_id]["is_correct"] == False

        # Testing third pathway
        next_id1 = client.post(f'/api/tutorial/{tute_id}/content/{q1_id}/response', headers={'Authorization': f'Bearer {token}'},json=third_path_1).get_json()["next_id"]
        next_id2 = client.post(f'/api/tutorial/{tute_id}/content/{next_id1}/response', headers={'Authorization': f'Bearer {token}'},json=third_path_2).get_json()["next_id"]
        next_id3 = client.post(f'/api/tutorial/{tute_id}/content/{next_id2}/response', headers={'Authorization': f'Bearer {token}'},json=third_path_3).get_json()["next_id"]
        next_id4 = client.post(f'/api/tutorial/{tute_id}/content/{next_id3}/response', headers={'Authorization': f'Bearer {token}'},json=third_path_4).get_json()["next_id"]

        res = client.get(f'/api/tutorial/{tute_id}/content/response', headers={'Authorization': f'Bearer {token}'})
        list = res.get_json()

        assert len(list) == 7
        assert list[q1_id]["time_taken"] == 40
        assert list[q1_id]["is_correct"] == False

        assert list[q2_id]["time_taken"] == 50
        assert list[q2_id]["is_correct"] == False

        assert list[q6_id]["time_taken"] == 60
        assert list[q6_id]["is_correct"] == False

        assert list[q7_id]["time_taken"] == 70
        assert list[q7_id]["is_correct"] == False

class TestSaveProgress():
    def test_save_progress_successfully(self, client):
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

        tutorial_data1 = {
            "title": "Tutorial 1",
            "description": "a tutorial about elements of periodic table",
            "deadline": future_time,
            "release_date": current_time,
            "status": "open",
            "visibility": "All classroom members"
        }

        tutorial_data2 = {
            "title": "Tutorial 2",
            "description": "a tutorial about elements of periodic table",
            "deadline": future_time,
            "release_date": current_time,
            "status": "open",
            "visibility": "All classroom members"
        }

        tutorial_data3 = {
            "title": "Tutorial 3",
            "description": "a tutorial about elements of periodic table",
            "deadline": future_time,
            "release_date": current_time,
            "status": "open",
            "visibility": "All classroom members"
        }

        # Create tutorial
        tute_id1 = client.post(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'},json=tutorial_data1).get_json()["tutorial_id"]
        tute_id2 = client.post(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'},json=tutorial_data2).get_json()["tutorial_id"]
        tute_id3 = client.post(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'},json=tutorial_data3).get_json()["tutorial_id"]
        

        question_1 = {
            "type": "multiple choice", 
            "title": "question 1",
            "question": "question 1",
            "options": ["A", "B", "C", "D"],
            "correct_answer": "A",
            "adaptive_pathway": {
                "type": None,
                "max_attempts": 1,
                "on_next": None
            }
        }   

        question_2 = {
            "type": "multiple choice", 
            "title": "question 2",
            "question": "question 2",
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

        question_3 = {
            "type": "multiple choice", 
            "title": "question 3",
            "question": "question 3",
            "options": ["A", "B", "C", "D"],
            "correct_answer": "A",
            "adaptive_pathway": {
                "type": None,
                "max_attempts": 1,
                "on_next": None
            }
        }  

        # insert content
        tute1_content1 = client.post(f'/api/tutorial/{tute_id1}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=question_3).get_json()["content_id"]
        tute1_content2 = client.post(f'/api/tutorial/{tute_id1}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=question_2).get_json()["content_id"]
        tute1_content3 = client.post(f'/api/tutorial/{tute_id1}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=question_1).get_json()["content_id"]

        tute2_content1 = client.post(f'/api/tutorial/{tute_id2}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=question_3).get_json()["content_id"]
        tute2_content2 = client.post(f'/api/tutorial/{tute_id2}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=question_2).get_json()["content_id"]
        tute2_content3 = client.post(f'/api/tutorial/{tute_id2}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=question_1).get_json()["content_id"]

        tute3_content1 = client.post(f'/api/tutorial/{tute_id3}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=question_3).get_json()["content_id"]
        tute3_content2 = client.post(f'/api/tutorial/{tute_id3}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=question_2).get_json()["content_id"]
        tute3_content3 = client.post(f'/api/tutorial/{tute_id3}/content?section=0', headers={'Authorization': f'Bearer {token}'},json=question_1).get_json()["content_id"]


        # update progress of each tutorial
        tute1_progress = {"status": "in_progress"}
        res1 = client.post(f'/api/tutorial/{tute_id1}/content/{tute1_content1}', headers={'Authorization': f'Bearer {token}'},json=tute1_progress)

        tute2_progress = {"status": "complete"}
        res2 = client.post(f'/api/tutorial/{tute_id2}/content/{tute2_content2}', headers={'Authorization': f'Bearer {token}'},json=tute2_progress)

        # test that progress is saved successfully in DB
        assert res1.status_code == 201 and res2.status_code == 201

        # test progress is present when retrieving tutorials
        tutorial_list = client.get(f'/api/classrooms/{class_id}/tutorials', headers={'Authorization': f'Bearer {token}'}).get_json()
        pp(tutorial_list)

        for tute in tutorial_list:
            if tute["tutorial_id"] == tute_id1:
                assert tute["status"] == "in_progress"
                assert tute["current_content"] == tute1_content1
            elif tute["tutorial_id"] == tute_id2:
                assert tute["status"] == "complete"
                assert tute["current_content"] == None
            elif tute["tutorial_id"] == tute_id3:
                assert tute["status"] == "not_started"
                assert tute["current_content"] == None


