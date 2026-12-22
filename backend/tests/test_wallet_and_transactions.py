from fastapi.testclient import TestClient
from sqlalchemy.orm import Session
from app.models import LedgerEntryType, TransactionStatus, UserRole
from tests.conftest import (
    login_and_get_headers,
    seed_ledger_entry,
    seed_transaction,
    seed_user,
)


def test_wallet_ownership_and_ledger_balance(client: TestClient, db_session: Session):
    user_a = seed_user(
        db_session,
        email="wallet.a@example.com",
        mobile_number="9833333331",
        role=UserRole.CUSTOMER,
    )
    user_b = seed_user(
        db_session,
        email="wallet.b@example.com",
        mobile_number="9833333332",
        role=UserRole.CUSTOMER,
    )

    seed_ledger_entry(
        db_session,
        wallet_id=user_a.wallet.id,
        entry_type=LedgerEntryType.CREDIT,
        amount="1500.50",
        ref="REF-A-001",
    )
    seed_ledger_entry(
        db_session,
        wallet_id=user_a.wallet.id,
        entry_type=LedgerEntryType.DEBIT,
        amount="250.25",
        ref="REF-A-002",
    )
    seed_ledger_entry(
        db_session,
        wallet_id=user_b.wallet.id,
        entry_type=LedgerEntryType.CREDIT,
        amount="9000.00",
        ref="REF-B-001",
    )

    headers_a = login_and_get_headers(client, user_a.email)
    headers_b = login_and_get_headers(client, user_b.email)

    wallet_a = client.get("/api/v1/wallet/me", headers=headers_a)
    assert wallet_a.status_code == 200
    assert wallet_a.json()["currency"] == "INR"
    assert wallet_a.json()["balance"] == "1250.25"

    ledger_a = client.get("/api/v1/wallet/me/ledger", headers=headers_a)
    assert ledger_a.status_code == 200
    assert ledger_a.json()["total"] == 2
    refs_a = {item["transaction_reference"] for item in ledger_a.json()["items"]}
    assert "REF-B-001" not in refs_a

    wallet_b = client.get("/api/v1/wallet/me", headers=headers_b)
    assert wallet_b.json()["balance"] == "9000.00"


def test_transaction_access_restrictions(client: TestClient, db_session: Session):
    cust_a = seed_user(
        db_session,
        email="txn.a@example.com",
        mobile_number="9844444441",
        role=UserRole.CUSTOMER,
    )
    cust_b = seed_user(
        db_session,
        email="txn.b@example.com",
        mobile_number="9844444442",
        role=UserRole.CUSTOMER,
    )
    admin = seed_user(
        db_session,
        email="txn.admin@example.com",
        mobile_number="9844444443",
        role=UserRole.ADMIN,
    )

    txn_a = seed_transaction(db_session, cust_a.id, "TXN-A-100", status=TransactionStatus.SUCCESS)
    txn_b = seed_transaction(db_session, cust_b.id, "TXN-B-200", status=TransactionStatus.PENDING)

    headers_a = login_and_get_headers(client, cust_a.email)
    headers_admin = login_and_get_headers(client, admin.email)

    # Customer A sees only own transaction in list
    list_a = client.get("/api/v1/transactions", headers=headers_a)
    assert list_a.status_code == 200
    assert list_a.json()["total"] == 1
    assert list_a.json()["items"][0]["transaction_reference"] == "TXN-A-100"

    # Customer A cannot access Customer B's transaction by ID (IDOR protection)
    forbidden = client.get(f"/api/v1/transactions/{txn_b.id}", headers=headers_a)
    assert forbidden.status_code == 403

    # Customer A can access own transaction by ID
    own = client.get(f"/api/v1/transactions/{txn_a.id}", headers=headers_a)
    assert own.status_code == 200

    # Admin can access both and filter by status
    admin_list = client.get("/api/v1/transactions?status=PENDING", headers=headers_admin)
    assert admin_list.status_code == 200
    assert admin_list.json()["total"] == 1
    assert admin_list.json()["items"][0]["transaction_reference"] == "TXN-B-200"
