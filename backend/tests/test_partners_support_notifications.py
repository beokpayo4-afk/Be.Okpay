from fastapi.testclient import TestClient
from sqlalchemy.orm import Session
from app.models import UserRole
from tests.conftest import login_and_get_headers, seed_notification, seed_user


def test_partner_scoping_and_pan_protection(client: TestClient, db_session: Session):
    dist_1 = seed_user(
        db_session,
        email="dist1@example.com",
        mobile_number="9855555551",
        role=UserRole.DISTRIBUTOR,
        full_name="Dist One",
        pan="ABCDE1234F",
    )
    dist_2 = seed_user(
        db_session,
        email="dist2@example.com",
        mobile_number="9855555552",
        role=UserRole.DISTRIBUTOR,
        full_name="Dist Two",
    )
    agent_1 = seed_user(
        db_session,
        email="agent1@example.com",
        mobile_number="9855555553",
        role=UserRole.AGENT,
        full_name="Agent One",
        distributor_profile_id=dist_1.distributor_profile.id,
        pan="FGHIJ5678K",
    )
    agent_2 = seed_user(
        db_session,
        email="agent2@example.com",
        mobile_number="9855555554",
        role=UserRole.AGENT,
        full_name="Agent Two",
        distributor_profile_id=dist_2.distributor_profile.id,
    )
    admin = seed_user(
        db_session,
        email="partner.admin@example.com",
        mobile_number="9855555555",
        role=UserRole.ADMIN,
    )

    dist1_headers = login_and_get_headers(client, dist_1.email)
    admin_headers = login_and_get_headers(client, admin.email)

    # Distributor 1 sees only Agent 1 in list, and PAN is never included
    dist_agents = client.get("/api/v1/agents", headers=dist1_headers)
    assert dist_agents.status_code == 200
    assert dist_agents.json()["total"] == 1
    row = dist_agents.json()["items"][0]
    assert row["agent_id"] == agent_1.agent_profile.id
    assert "pan_number" not in row
    assert "FGHIJ5678K" not in str(row)

    # Distributor 1 cannot view Agent 2 detail
    assert (
        client.get(f"/api/v1/agents/{agent_2.agent_profile.id}", headers=dist1_headers).status_code
        == 403
    )

    # Admin sees masked PAN on detail endpoint, never raw PAN
    detail = client.get(f"/api/v1/agents/{agent_1.agent_profile.id}", headers=admin_headers)
    assert detail.status_code == 200
    assert detail.json()["masked_pan"] == "FG******8K"
    assert "FGHIJ5678K" not in detail.text


def test_support_tickets_and_notifications_isolation(client: TestClient, db_session: Session):
    user_1 = seed_user(
        db_session,
        email="sup1@example.com",
        mobile_number="9866666661",
        role=UserRole.CUSTOMER,
    )
    user_2 = seed_user(
        db_session,
        email="sup2@example.com",
        mobile_number="9866666662",
        role=UserRole.CUSTOMER,
    )
    admin = seed_user(
        db_session,
        email="sup.admin@example.com",
        mobile_number="9866666663",
        role=UserRole.ADMIN,
    )

    h1 = login_and_get_headers(client, user_1.email)
    h2 = login_and_get_headers(client, user_2.email)
    h_admin = login_and_get_headers(client, admin.email)

    # User 1 creates ticket
    created = client.post(
        "/api/v1/support/tickets",
        headers=h1,
        json={
            "subject": "Bill payment query",
            "description": "Need clarification on electricity bill reference format.",
            "priority": "MEDIUM",
        },
    )
    assert created.status_code == 201
    ticket_id = created.json()["id"]

    # User 2 cannot read User 1's ticket
    assert client.get(f"/api/v1/support/tickets/{ticket_id}", headers=h2).status_code == 403
    # Admin can read User 1's ticket
    assert client.get(f"/api/v1/support/tickets/{ticket_id}", headers=h_admin).status_code == 200

    # Notifications ownership
    note = seed_notification(db_session, user_1.id, title="KYC Update", message="Profile verified.")
    assert client.get("/api/v1/notifications", headers=h1).json()["total"] == 1
    assert client.patch(f"/api/v1/notifications/{note.id}/read", headers=h2).status_code == 403
    marked = client.patch(f"/api/v1/notifications/{note.id}/read", headers=h1)
    assert marked.status_code == 200
    assert marked.json()["is_read"] is True
