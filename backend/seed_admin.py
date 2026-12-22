"""
Provision or update a BE.OKPAY Admin account using environment variables.

No hardcoded password is stored in this script.
Set ADMIN_EMAIL and ADMIN_PASSWORD in backend/.env (or shell env) before running:
    python seed_admin.py
"""

import os
import sys
from dotenv import load_dotenv
from sqlalchemy import select
from app.core.database import SessionLocal
from app.core.security import hash_password
from app.models import AccountStatus, User, UserRole, Wallet, WalletStatus

load_dotenv()


def main() -> int:
    email = (os.getenv("ADMIN_EMAIL") or "").strip().lower()
    password = (os.getenv("ADMIN_PASSWORD") or "").strip()
    full_name = (os.getenv("ADMIN_NAME") or "BE.OKPAY Admin").strip()
    mobile_number = (os.getenv("ADMIN_MOBILE") or "9800000001").strip()

    if not email or not password:
        print("Error: ADMIN_EMAIL and ADMIN_PASSWORD must be set in environment or backend/.env.")
        return 1
    if len(password) < 8:
        print("Error: ADMIN_PASSWORD must be at least 8 characters long.")
        return 1

    db = SessionLocal()
    try:
        user = db.execute(select(User).where(User.email == email)).scalar_one_or_none()
        if user:
            user.full_name = full_name
            user.mobile_number = mobile_number
            user.password_hash = hash_password(password)
            user.role = UserRole.ADMIN.value
            user.account_status = AccountStatus.ACTIVE.value
            user.is_verified = True
            db.commit()
            print(f"Updated existing admin account: {email}")
        else:
            user = User(
                full_name=full_name,
                email=email,
                mobile_number=mobile_number,
                password_hash=hash_password(password),
                role=UserRole.ADMIN.value,
                account_status=AccountStatus.ACTIVE.value,
                is_verified=True,
            )
            db.add(user)
            db.flush()
            db.add(Wallet(user_id=user.id, currency="INR", status=WalletStatus.ACTIVE.value))
            db.commit()
            print(f"Created new admin account: {email}")
    finally:
        db.close()

    return 0


if __name__ == "__main__":
    sys.exit(main())
