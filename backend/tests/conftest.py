from collections.abc import Generator
from decimal import Decimal
import os
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import Session, sessionmaker
from sqlalchemy.pool import StaticPool

# Force test environment before importing app modules
os.environ["APP_ENV"] = "test"

from app.core.database import Base, get_db  # noqa: E402
from app.core.security import encrypt_sensitive_value, hash_password  # noqa: E402
from app.main import app  # noqa: E402
from app.models import (  # noqa: E402
    AccountStatus,
    AgentProfile,
    ApprovalStatus,
    CustomerProfile,
    DistributorProfile,
    LedgerEntryType,
    Notification,
    Transaction,
    TransactionStatus,
    User,
    UserRole,
    Wallet,
    WalletLedger,
    WalletStatus,
)

TEST_DATABASE_URL = "sqlite:///:memory:"

test_engine = create_engine(
    TEST_DATABASE_URL,
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=test_engine)


@pytest.fixture()
def db_session() -> Generator[Session, None, None]:
    Base.metadata.create_all(bind=test_engine)
    session = TestingSessionLocal()
    try:
        yield session
    finally:
        session.close()
        Base.metadata.drop_all(bind=test_engine)


@pytest.fixture()
def client(db_session: Session) -> Generator[TestClient, None, None]:
    def _override_get_db():
        try:
            yield db_session
        finally:
            pass

    app.dependency_overrides[get_db] = _override_get_db
    with TestClient(app) as test_client:
        yield test_client
    app.dependency_overrides.clear()


def seed_user(
    db: Session,
    *,
    email: str,
    mobile_number: str,
    role: UserRole,
    full_name: str = "Test User",
    password: str = "StrongPass@123",
    distributor_profile_id: int | None = None,
    pan: str | None = None,
) -> User:
    user = User(
        full_name=full_name,
        email=email,
        mobile_number=mobile_number,
        password_hash=hash_password(password),
        role=role.value,
        account_status=AccountStatus.ACTIVE.value,
        is_verified=True,
    )
    db.add(user)
    db.flush()

    if role == UserRole.CUSTOMER:
        db.add(
            CustomerProfile(
                user_id=user.id,
                address="12 Test Street",
                city="Mumbai",
                district="Mumbai",
                state="Maharashtra",
                pincode="400001",
            )
        )
    elif role == UserRole.DISTRIBUTOR:
        db.add(
            DistributorProfile(
                user_id=user.id,
                business_name=f"{full_name} Distribution",
                business_address="45 Commerce Park, Pune",
                pan_number=encrypt_sensitive_value(pan or "ABCDE1234F"),
                approval_status=ApprovalStatus.APPROVED.value,
            )
        )
    elif role == UserRole.AGENT:
        db.add(
            AgentProfile(
                user_id=user.id,
                shop_name=f"{full_name} Point",
                business_address="78 Market Lane, Thane",
                pan_number=encrypt_sensitive_value(pan or "FGHIJ5678K"),
                distributor_id=distributor_profile_id,
                approval_status=ApprovalStatus.APPROVED.value,
            )
        )

    wallet = Wallet(user_id=user.id, currency="INR", status=WalletStatus.ACTIVE.value)
    db.add(wallet)
    db.flush()
    db.commit()
    db.refresh(user)
    return user


def login_and_get_headers(
    client: TestClient,
    identifier: str,
    password: str = "StrongPass@123",
    role: str | None = None,
) -> dict[str, str]:
    payload = {"identifier": identifier, "password": password}
    if role:
        payload["role"] = role
    resp = client.post("/api/v1/auth/login", json=payload)
    assert resp.status_code == 200, resp.text
    token = resp.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}


def seed_ledger_entry(
    db: Session,
    wallet_id: int,
    entry_type: LedgerEntryType,
    amount: str,
    ref: str,
    description: str = "Sample ledger entry",
) -> WalletLedger:
    row = WalletLedger(
        wallet_id=wallet_id,
        transaction_reference=ref,
        entry_type=entry_type.value,
        amount=Decimal(amount),
        description=description,
    )
    db.add(row)
    db.commit()
    db.refresh(row)
    return row


def seed_transaction(
    db: Session,
    user_id: int,
    ref: str,
    service_type: str = "MOBILE_RECHARGE",
    amount: str = "299.00",
    status: TransactionStatus = TransactionStatus.SUCCESS,
) -> Transaction:
    txn = Transaction(
        transaction_reference=ref,
        user_id=user_id,
        service_type=service_type,
        amount=Decimal(amount),
        status=status.value,
        provider_reference=f"PROV-{ref}",
    )
    db.add(txn)
    db.commit()
    db.refresh(txn)
    return txn


def seed_notification(
    db: Session,
    user_id: int,
    title: str = "Welcome",
    message: str = "Welcome to BE.OKPAY",
) -> Notification:
    note = Notification(user_id=user_id, title=title, message=message, is_read=False)
    db.add(note)
    db.commit()
    db.refresh(note)
    return note
