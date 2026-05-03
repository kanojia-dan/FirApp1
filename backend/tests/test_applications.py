import os
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://berlin-rental-80sqm.preview.emergentagent.com').rstrip('/')


@pytest.fixture
def api():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# Health/root endpoint
def test_root(api):
    r = api.get(f"{BASE_URL}/api/")
    assert r.status_code == 200
    assert r.json() == {"message": "Spandau Apartment Listing API"}


# Successful application creation
def test_create_application_success(api):
    payload = {
        "consent": True,
        "preferred_language": "en",
        "full_name": "TEST_John Doe",
        "email": "test_john@example.com",
        "phone": "+49 1234567",
    }
    r = api.post(f"{BASE_URL}/api/applications", json=payload)
    assert r.status_code in (200, 201), r.text
    data = r.json()
    assert "id" in data and isinstance(data["id"], str)
    assert "timestamp" in data
    assert data["full_name"] == payload["full_name"]
    assert data["email"] == payload["email"]
    assert "_id" not in data


# Consent required validation
def test_create_application_no_consent(api):
    payload = {
        "consent": False,
        "preferred_language": "en",
        "full_name": "TEST_NoConsent",
        "email": "noc@example.com",
        "phone": "+49 1",
    }
    r = api.post(f"{BASE_URL}/api/applications", json=payload)
    assert r.status_code == 400
    assert "Consent" in r.json().get("detail", "")


# Email validation
def test_create_application_invalid_email(api):
    payload = {
        "consent": True,
        "preferred_language": "en",
        "full_name": "TEST_BadMail",
        "email": "not-an-email",
        "phone": "+49 1",
    }
    r = api.post(f"{BASE_URL}/api/applications", json=payload)
    assert r.status_code == 422


# List applications - no _id leak, sorted desc, contains created
def test_list_applications(api):
    payload = {
        "consent": True,
        "preferred_language": "de",
        "full_name": "TEST_ListUser",
        "email": "test_list@example.com",
        "phone": "+49 999",
    }
    cr = api.post(f"{BASE_URL}/api/applications", json=payload)
    assert cr.status_code in (200, 201)
    created_id = cr.json()["id"]

    r = api.get(f"{BASE_URL}/api/applications")
    assert r.status_code == 200
    items = r.json()
    assert isinstance(items, list)
    assert all("_id" not in it for it in items)
    ids = [it["id"] for it in items]
    assert created_id in ids
    # First item should be the most recent (the one we just created or another recent TEST_)
    assert items[0]["id"] == created_id or items[0]["timestamp"] >= cr.json()["timestamp"]
