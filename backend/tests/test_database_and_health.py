from sqlalchemy import text
from sqlalchemy.orm import Session
from fastapi.testclient import TestClient


def test_database_connection(db_session: Session):
    result = db_session.execute(text("SELECT 1")).scalar_one()
    assert result == 1


def test_root_and_health_endpoints(client: TestClient):
    root_resp = client.get("/")
    assert root_resp.status_code == 200
    assert root_resp.json()["docs"] == "/docs"

    health_resp = client.get("/health")
    assert health_resp.status_code == 200
    body = health_resp.json()
    assert "status" in body
    assert body["service"] == "BE.OKPAY API"

    v1_health = client.get("/api/v1/health")
    assert v1_health.status_code == 200


def test_openapi_docs_available(client: TestClient):
    docs_resp = client.get("/docs")
    assert docs_resp.status_code == 200
    redoc_resp = client.get("/redoc")
    assert redoc_resp.status_code == 200
