# configuration file for tests

import pytest
from server import app, get_db

@pytest.fixture
def client():
    app.config['TESTING'] = True
    db = get_db()

    db.client.drop_database('test_db') # drop the database after each test

    with app.test_client() as client:
        yield client

    db.client.drop_database('test_db') # drop database after tests have finished


