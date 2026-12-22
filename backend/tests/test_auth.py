from fastapi.testclient import TestClient
from app.core.security import decode_token, hash_password, verify_password


def test_password_hashing_and_verification():
    hashed = hash_password("MySecurePass@2026")
    assert hashed != "MySecurePass@2026"
    assert hashed.startswith("$argon2")
    assert verify_password("MySecurePass@2026", hashed) is True
    assert verify_password("WrongPass@2026", hashed) is False


def test_register_login_refresh_logout_flow(client: TestClient):
    # Register customer
    reg = client.post(
        "/api/v1/auth/register",
        json={
            "full_name": "Aarav Test",
            "email": "aarav.test@example.com",
            "mobile_number": "9876543210",
            "password": "Password@123",
            "role": "CUSTOMER",
            "city": "Mumbai",
            "state": "Maharashtra",
            "pincode": "400001",
        },
    )
    assert reg.status_code == 201, reg.text
    reg_body = reg.json()
    assert reg_body["user"]["email"] == "aarav.test@example.com"
    assert reg_body["user"]["role"] == "CUSTOMER"
    assert "password_hash" not in reg_body["user"]
    assert reg_body["access_token"]
    assert reg_body["refresh_token"]

    # Validate JWT payload
    decoded = decode_token(reg_body["access_token"], expected_type="access")
    assert decoded is not None
    assert decoded["role"] == "CUSTOMER"

    # Duplicate email rejected
    dup_email = client.post(
        "/api/v1/auth/register",
        json={
            "full_name": "Dup User",
            "email": "aarav.test@example.com",
            "mobile_number": "9876543211",
            "password": "Password@123",
            "role": "CUSTOMER",
        },
    )
    assert dup_email.status_code == 409

    # Duplicate mobile rejected
    dup_mobile = client.post(
        "/api/v1/auth/register",
        json={
            "full_name": "Dup Mobile",
            "email": "other.test@example.com",
            "mobile_number": "9876543210",
            "password": "Password@123",
            "role": "CUSTOMER",
        },
    )
    assert dup_mobile.status_code == 409

    # Login with mobile number
    login = client.post(
        "/api/v1/auth/login",
        json={
            "identifier": "9876543210",
            "password": "Password@123",
            "role": "CUSTOMER",
        },
    )
    assert login.status_code == 200
    tokens = login.json()

    # /auth/me with valid access token
    me = client.get(
        "/api/v1/auth/me",
        headers={"Authorization": f"Bearer {tokens['access_token']}"},
    )
    assert me.status_code == 200
    assert me.json()["mobile_number"] == "9876543210"

    # Refresh token rotation
    refreshed = client.post(
        "/api/v1/auth/refresh",
        json={"refresh_token": tokens["refresh_token"]},
    )
    assert refreshed.status_code == 200
    new_refresh = refreshed.json()["refresh_token"]
    new_access = refreshed.json()["access_token"]

    # Reusing old rotated refresh token must fail
    reuse_old = client.post(
        "/api/v1/auth/refresh",
        json={"refresh_token": tokens["refresh_token"]},
    )
    assert reuse_old.status_code == 401

    # Logout revokes the new refresh token
    logout = client.post(
        "/api/v1/auth/logout",
        json={"refresh_token": new_refresh},
        headers={"Authorization": f"Bearer {new_access}"},
    )
    assert logout.status_code == 200

    # Refresh after logout fails
    after_logout = client.post(
        "/api/v1/auth/refresh",
        json={"refresh_token": new_refresh},
    )
    assert after_logout.status_code == 401


def test_invalid_registration_and_login_validation(client: TestClient):
    # Invalid Indian mobile (starts with 1)
    bad_mobile = client.post(
        "/api/v1/auth/register",
        json={
            "full_name": "Bad Mobile",
            "email": "bad.mobile@example.com",
            "mobile_number": "1234567890",
            "password": "Password@123",
            "role": "CUSTOMER",
        },
    )
    assert bad_mobile.status_code == 422

    # Admin self-registration blocked
    admin_reg = client.post(
        "/api/v1/auth/register",
        json={
            "full_name": "Fake Admin",
            "email": "fake.admin@example.com",
            "mobile_number": "9876543299",
            "password": "Password@123",
            "role": "ADMIN",
        },
    )
    assert admin_reg.status_code == 422

    # Missing token on /auth/me
    unauth = client.get("/api/v1/auth/me")
    assert unauth.status_code == 401

    # Tampered token on /auth/me
    bad_token = client.get(
        "/api/v1/auth/me",
        headers={"Authorization": "Bearer invalid.jwt.token"},
    )
    assert bad_token.status_code == 401
