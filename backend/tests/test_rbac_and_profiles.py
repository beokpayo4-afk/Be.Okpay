from fastapi.testclient import TestClient
from sqlalchemy.orm import Session
from app.models import UserRole
from tests.conftest import login_and_get_headers, seed_user


def test_profile_access_and_self_update(client: TestClient, db_session: Session):
    customer = seed_user(
        db_session,
        email="cust.profile@example.com",
        mobile_number="9811111111",
        role=UserRole.CUSTOMER,
        full_name="Priya Customer",
    )
    headers = login_and_get_headers(client, customer.email)

    me = client.get("/api/v1/users/me", headers=headers)
    assert me.status_code == 200
    assert me.json()["full_name"] == "Priya Customer"

    full = client.get("/api/v1/users/me/profile", headers=headers)
    assert full.status_code == 200
    assert full.json()["customer_profile"]["city"] == "Mumbai"

    updated = client.put(
        "/api/v1/users/me",
        headers=headers,
        json={"full_name": "Priya Updated", "city": "Pune", "pincode": "411001"},
    )
    assert updated.status_code == 200
    assert updated.json()["user"]["full_name"] == "Priya Updated"
    assert updated.json()["customer_profile"]["city"] == "Pune"
    assert updated.json()["customer_profile"]["pincode"] == "411001"


def test_role_based_access_enforcement(client: TestClient, db_session: Session):
    customer = seed_user(
        db_session,
        email="rbac.customer@example.com",
        mobile_number="9822222221",
        role=UserRole.CUSTOMER,
    )
    agent = seed_user(
        db_session,
        email="rbac.agent@example.com",
        mobile_number="9822222222",
        role=UserRole.AGENT,
    )
    admin = seed_user(
        db_session,
        email="rbac.admin@example.com",
        mobile_number="9822222223",
        role=UserRole.ADMIN,
    )

    cust_headers = login_and_get_headers(client, customer.email)
    agent_headers = login_and_get_headers(client, agent.email)
    admin_headers = login_and_get_headers(client, admin.email)

    # Customer cannot list agents or distributors
    assert client.get("/api/v1/agents", headers=cust_headers).status_code == 403
    assert client.get("/api/v1/distributors", headers=cust_headers).status_code == 403

    # Agent cannot list all agents or distributors
    assert client.get("/api/v1/agents", headers=agent_headers).status_code == 403
    assert client.get("/api/v1/distributors", headers=agent_headers).status_code == 403

    # Admin can list both
    assert client.get("/api/v1/agents", headers=admin_headers).status_code == 200
    assert client.get("/api/v1/distributors", headers=admin_headers).status_code == 200
