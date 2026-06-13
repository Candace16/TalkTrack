import pytest
from fastapi.testclient import TestClient
from app.main import app
from .test_auth import client, setup_db

def get_auth_token():
    client.post(
        "/api/v1/auth/register",
        json={"email": "session@example.com", "password": "password123", "full_name": "Session User"}
    )
    response = client.post(
        "/api/v1/auth/login",
        data={"username": "session@example.com", "password": "password123"}
    )
    return response.json()["access_token"]

def test_create_session(setup_db):
    token = get_auth_token()
    response = client.post(
        "/api/v1/sessions/",
        json={"title": "Test Meeting", "speaker_count": 2},
        headers={"Authorization": f"Bearer {token}"}
    )
    assert response.status_code == 200
    data = response.json()
    assert data["title"] == "Test Meeting"
    assert data["status"] == "recording"
    assert "id" in data

def test_get_sessions(setup_db):
    token = get_auth_token()
    # Create one
    client.post(
        "/api/v1/sessions/",
        json={"title": "Test Meeting", "speaker_count": 2},
        headers={"Authorization": f"Bearer {token}"}
    )
    
    # Get all
    response = client.get(
        "/api/v1/sessions/",
        headers={"Authorization": f"Bearer {token}"}
    )
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 1
    assert data[0]["title"] == "Test Meeting"
