import pytest 

# Testing POST user route
def test_post_route(client):
    response = client.post('/add', json={"name": "Jessica", "age": 20})
    assert response.status_code == 201
    assert response.get_json()["message"] == "Data added successfully"

# Testing GET user route 
def test_get_route(client):
    client.post('/add', json={"name": "Alice", "age": 21})
    client.post('/add', json={"name": "Betty", "age": 22})

    response = client.get('/get')
    assert response.status_code == 200
    data = response.get_json()
    assert len(data) == 2
    assert data[0]["name"] == "Alice"
    assert data[0]["age"] == 21
    assert data[1]["name"] == "Betty"
    assert data[1]["age"] == 22



