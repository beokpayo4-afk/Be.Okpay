# BE.OKPAY Backend Foundation (FastAPI + PostgreSQL)

Modular, secure Python FastAPI backend foundation for the BE.OKPAY fintech payment portal (`beokpay.com`).

## Technology Stack

- **Python** 3.10+
- **FastAPI** + **Uvicorn**
- **PostgreSQL** + **SQLAlchemy 2.0** (`psycopg` v3)
- **Alembic** for versioned schema migrations
- **Pydantic v2** + **pydantic-settings**
- **PyJWT** (Access + Refresh tokens with rotation & revocation)
- **Argon2id** (`argon2-cffi`) password hashing (+ bcrypt verification compatibility)
- **Fernet** (`cryptography`) at-rest encryption for sensitive PAN identifiers
- **Pytest** + **HTTPX** for automated testing

## Folder Structure

```text
backend/
├── app/
│   ├── main.py                  # FastAPI app, CORS, exception handlers, /health, /docs, /redoc
│   ├── core/
│   │   ├── config.py            # Environment settings (pydantic-settings)
│   │   ├── database.py          # SQLAlchemy 2.0 engine, SessionLocal, Base, get_db
│   │   └── security.py          # Argon2 hashing, JWT access/refresh tokens, encryption helpers
│   ├── models/
│   │   ├── enums.py             # Role, AccountStatus, ApprovalStatus, Wallet/Txn/Ticket enums
│   │   ├── user.py              # User, CustomerProfile, AgentProfile, DistributorProfile, RefreshToken
│   │   ├── wallet.py            # Wallet, WalletLedger (immutable INR ledger)
│   │   ├── transaction.py       # Transaction, Commission
│   │   └── operations.py        # SupportTicket, Notification, AuditLog
│   ├── schemas/                 # Pydantic v2 request/response schemas
│   ├── repositories/            # Parameterized SQLAlchemy 2.0 queries
│   ├── services/                # Business logic, RBAC scoping, ownership checks, audit logging
│   ├── api/
│   │   ├── deps.py              # get_current_user & require_roles RBAC dependencies
│   │   └── routes/              # Modular v1 routers
│   ├── middleware/
│   │   ├── error_handler.py     # Safe JSON error responses (no internal tracebacks)
│   │   └── rate_limit.py        # Sliding-window rate limiter for auth endpoints
│   └── utils/
│       ├── validators.py        # Email, Indian mobile, Indian pincode, PAN validation
│       └── masking.py           # PAN masking (e.g. AB******4F)
├── alembic/
│   ├── env.py
│   └── versions/
│       └── 20261222_0001_initial_schema.py
├── tests/                       # Pytest test suite
├── .env.example
├── alembic.ini
├── requirements.txt
└── seed_admin.py                # Env-driven admin provisioning (no hardcoded passwords)
```

## Setup & Local Development

### 1. Create Virtual Environment & Install Dependencies

```bash
cd backend
python -m venv .venv
# Windows (PowerShell)
.\.venv\Scripts\Activate.ps1
# Windows (Git Bash)
source .venv/Scripts/activate
# macOS / Linux
source .venv/bin/activate

pip install -r requirements.txt
```

### 2. Configure PostgreSQL & Environment Variables

Copy `.env.example` to `.env` and fill in your PostgreSQL connection string and JWT secret:

```bash
cp .env.example .env
```

Required variables:

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL SQLAlchemy URL (`postgresql+psycopg://USER:PASSWORD@HOST:5432/beokpay`) |
| `JWT_SECRET_KEY` | Strong random secret (generate with `python -c "import secrets; print(secrets.token_urlsafe(64))"`) |
| `JWT_ALGORITHM` | Default `HS256` |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | Default `30` |
| `REFRESH_TOKEN_EXPIRE_DAYS` | Default `7` |
| `CORS_ALLOWED_ORIGINS` | Comma-separated explicit frontend origins (e.g. `http://localhost:5173`) |
| `APP_ENV` | `development`, `staging`, or `production` |
| `DEBUG` | `true` in dev, `false` in production |

**Production hardening notes:**
- Set `APP_ENV=production` and `DEBUG=false`.
- Use a unique 64+ byte random `JWT_SECRET_KEY` stored in a secret manager.
- Enforce `sslmode=require` on `DATABASE_URL`.
- Restrict `CORS_ALLOWED_ORIGINS` to `https://beokpay.com` (and explicit subdomains only).

### 3. Database Migrations (Alembic)

Never modify tables manually outside Alembic migrations.

```bash
# Apply all migrations up to latest
alembic upgrade head

# Check current migration revision
alembic current

# Roll back one migration
alembic downgrade -1

# Roll back all migrations (development only)
alembic downgrade base

# Generate a new migration after model changes
alembic revision --autogenerate -m "describe_change"
```

### 4. Provision an Admin Account (Optional)

No default admin password is hardcoded. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env` (or your shell) and run:

```bash
python seed_admin.py
```

### 5. Run the FastAPI Server

```bash
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

- Health check: `http://127.0.0.1:8000/health`
- Swagger UI: `http://127.0.0.1:8000/docs`
- ReDoc: `http://127.0.0.1:8000/redoc`

### 6. Run Tests

```bash
pytest -v
```

---

## API Endpoint Reference (`/api/v1`)

| Method | Path | Auth / Role | Description |
|---|---|---|---|
| `GET` | `/health` | Public | API & PostgreSQL health status |
| `GET` | `/api/v1/health` | Public | Versioned health status |
| `POST` | `/api/v1/auth/register` | Public (rate-limited) | Register `CUSTOMER`, `AGENT`, or `DISTRIBUTOR` |
| `POST` | `/api/v1/auth/login` | Public (rate-limited) | Login via email or Indian mobile |
| `POST` | `/api/v1/auth/refresh` | Public (rate-limited) | Rotate refresh token & issue new token pair |
| `POST` | `/api/v1/auth/logout` | Authenticated | Revoke refresh token(s) |
| `GET` | `/api/v1/auth/me` | Authenticated | Get authenticated user summary |
| `GET` | `/api/v1/users/me` | Authenticated | Get own account details |
| `PUT` | `/api/v1/users/me` | Authenticated | Update own profile fields |
| `GET` | `/api/v1/users/me/profile` | Authenticated | Get full role-specific profile (masked PAN) |
| `GET` | `/api/v1/wallet/me` | Authenticated | Read-only INR wallet + ledger-derived balance |
| `GET` | `/api/v1/wallet/me/ledger` | Authenticated | Paginated immutable wallet ledger |
| `GET` | `/api/v1/transactions` | Authenticated (RBAC) | Paginated permitted transactions |
| `GET` | `/api/v1/transactions/{id}` | Authenticated (RBAC) | Single permitted transaction |
| `GET` | `/api/v1/agents` | `ADMIN`, `DISTRIBUTOR` | Paginated agents list (no PAN) |
| `GET` | `/api/v1/agents/{id}` | `ADMIN`, `DISTRIBUTOR`, `AGENT` | Agent detail (scoped, masked PAN) |
| `GET` | `/api/v1/distributors` | `ADMIN` | Paginated distributors list (no PAN) |
| `GET` | `/api/v1/distributors/{id}` | `ADMIN`, `DISTRIBUTOR` | Distributor detail (scoped, masked PAN) |
| `POST` | `/api/v1/support/tickets` | Authenticated | Create a support ticket |
| `GET` | `/api/v1/support/tickets` | Authenticated (RBAC) | List own tickets (`ADMIN` sees all) |
| `GET` | `/api/v1/support/tickets/{id}` | Authenticated (RBAC) | Get ticket detail (own or `ADMIN`) |
| `GET` | `/api/v1/notifications` | Authenticated | List own notifications |
| `PATCH` | `/api/v1/notifications/{id}/read` | Authenticated | Mark own notification as read |

---

## Frontend Integration Preparation (Next Phase)

The existing React frontend remains unchanged in Part 8. In Part 9, connect the frontend as follows:
1. Configure `VITE_API_BASE_URL=http://127.0.0.1:8000/api/v1` in `frontend/.env` (never put backend secrets like `DATABASE_URL` or `JWT_SECRET_KEY` in frontend env files).
2. Store only the short-lived `access_token` in memory/`sessionStorage` and use `POST /api/v1/auth/refresh` on expiry; call `POST /api/v1/auth/logout` on sign-out.
3. Replace static `src/data/*.js` demo arrays with live calls to `/users/me/profile`, `/wallet/me`, `/wallet/me/ledger`, `/transactions`, `/agents`, `/distributors`, `/support/tickets`, and `/notifications`.

### Example 1: Login (`POST /api/v1/auth/login`)

**Request:**
```json
{
  "identifier": "customer@example.com",
  "password": "StrongPassword@123",
  "role": "CUSTOMER"
}
```

**Response (`200 OK`):**
```json
{
  "message": "Login successful.",
  "access_token": "eyJhbGciOiJIUzI1NiIs...",
  "refresh_token": "eyJhbGciOiJIUzI1NiIs...",
  "token_type": "bearer",
  "expires_in_minutes": 30,
  "user": {
    "id": 1,
    "full_name": "Aarav Sharma",
    "email": "customer@example.com",
    "mobile_number": "9876543210",
    "role": "CUSTOMER",
    "account_status": "ACTIVE",
    "is_verified": true,
    "created_at": "2026-12-22T06:00:00Z",
    "updated_at": "2026-12-22T06:00:00Z"
  }
}
```

### Example 2: Full User Profile (`GET /api/v1/users/me/profile`)

**Request Header:**
```text
Authorization: Bearer <access_token>
```

**Response (`200 OK`):**
```json
{
  "user": {
    "id": 1,
    "full_name": "Aarav Sharma",
    "email": "customer@example.com",
    "mobile_number": "9876543210",
    "role": "CUSTOMER",
    "account_status": "ACTIVE",
    "is_verified": true,
    "created_at": "2026-12-22T06:00:00Z",
    "updated_at": "2026-12-22T06:00:00Z"
  },
  "customer_profile": {
    "address": "12 MG Road",
    "city": "Mumbai",
    "district": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001"
  },
  "agent_profile": null,
  "distributor_profile": null
}
```
