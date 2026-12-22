"""Initial BE.OKPAY Part 8 PostgreSQL schema.

Revision ID: 20261222_0001
Revises: None
Create Date: 2026-12-22 11:40:00
"""

from typing import Sequence, Union
from alembic import op
import sqlalchemy as sa

revision: str = "20261222_0001"
down_revision: Union[str, None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    bind = op.get_bind()
    inspector = sa.inspect(bind)
    existing_tables = set(inspector.get_table_names())

    # 1. users (create fresh or seamlessly upgrade legacy Part 3 table if present)
    if "users" not in existing_tables:
        op.create_table(
            "users",
            sa.Column("id", sa.Integer(), primary_key=True),
            sa.Column("full_name", sa.String(length=150), nullable=False),
            sa.Column("email", sa.String(length=255), nullable=False),
            sa.Column("mobile_number", sa.String(length=15), nullable=False),
            sa.Column("password_hash", sa.String(length=255), nullable=False),
            sa.Column("role", sa.String(length=32), nullable=False, server_default="CUSTOMER"),
            sa.Column("account_status", sa.String(length=32), nullable=False, server_default="ACTIVE"),
            sa.Column("is_verified", sa.Boolean(), nullable=False, server_default=sa.false()),
            sa.Column(
                "created_at",
                sa.DateTime(timezone=True),
                nullable=False,
                server_default=sa.func.now(),
            ),
            sa.Column(
                "updated_at",
                sa.DateTime(timezone=True),
                nullable=False,
                server_default=sa.func.now(),
            ),
        )
        op.create_index("ix_users_id", "users", ["id"])
        op.create_index("ix_users_email", "users", ["email"], unique=True)
        op.create_index("ix_users_mobile_number", "users", ["mobile_number"], unique=True)
        op.create_index("ix_users_role", "users", ["role"])
        op.create_index("ix_users_account_status", "users", ["account_status"])
    else:
        existing_cols = {c["name"] for c in inspector.get_columns("users")}
        if "mobile" in existing_cols and "mobile_number" not in existing_cols:
            op.alter_column("users", "mobile", new_column_name="mobile_number")
        if "account_status" not in existing_cols:
            op.add_column(
                "users",
                sa.Column(
                    "account_status",
                    sa.String(length=32),
                    nullable=False,
                    server_default="ACTIVE",
                ),
            )
            op.create_index("ix_users_account_status", "users", ["account_status"])
        if "is_verified" not in existing_cols:
            op.add_column(
                "users",
                sa.Column(
                    "is_verified",
                    sa.Boolean(),
                    nullable=False,
                    server_default=sa.true(),
                ),
            )
        if "updated_at" not in existing_cols:
            op.add_column(
                "users",
                sa.Column(
                    "updated_at",
                    sa.DateTime(timezone=True),
                    nullable=False,
                    server_default=sa.func.now(),
                ),
            )
        # Normalize existing Part 3 lowercase roles to uppercase enum values
        op.execute(sa.text("UPDATE users SET role = UPPER(role)"))

    # 2. customer_profiles
    if "customer_profiles" not in existing_tables:
        op.create_table(
            "customer_profiles",
            sa.Column("id", sa.Integer(), primary_key=True),
            sa.Column(
                "user_id",
                sa.Integer(),
                sa.ForeignKey("users.id", ondelete="CASCADE"),
                nullable=False,
            ),
            sa.Column("address", sa.Text(), nullable=True),
            sa.Column("city", sa.String(length=100), nullable=True),
            sa.Column("district", sa.String(length=100), nullable=True),
            sa.Column("state", sa.String(length=100), nullable=True),
            sa.Column("pincode", sa.String(length=10), nullable=True),
        )
        op.create_index("ix_customer_profiles_id", "customer_profiles", ["id"])
        op.create_index("ix_customer_profiles_user_id", "customer_profiles", ["user_id"], unique=True)

    # 3. distributor_profiles
    if "distributor_profiles" not in existing_tables:
        op.create_table(
            "distributor_profiles",
            sa.Column("id", sa.Integer(), primary_key=True),
            sa.Column(
                "user_id",
                sa.Integer(),
                sa.ForeignKey("users.id", ondelete="CASCADE"),
                nullable=False,
            ),
            sa.Column("business_name", sa.String(length=200), nullable=False),
            sa.Column("business_address", sa.Text(), nullable=True),
            sa.Column("pan_number", sa.String(length=512), nullable=True),
            sa.Column("approval_status", sa.String(length=32), nullable=False, server_default="PENDING"),
        )
        op.create_index("ix_distributor_profiles_id", "distributor_profiles", ["id"])
        op.create_index(
            "ix_distributor_profiles_user_id",
            "distributor_profiles",
            ["user_id"],
            unique=True,
        )
        op.create_index(
            "ix_distributor_profiles_approval_status",
            "distributor_profiles",
            ["approval_status"],
        )

    # 4. agent_profiles
    if "agent_profiles" not in existing_tables:
        op.create_table(
            "agent_profiles",
            sa.Column("id", sa.Integer(), primary_key=True),
            sa.Column(
                "user_id",
                sa.Integer(),
                sa.ForeignKey("users.id", ondelete="CASCADE"),
                nullable=False,
            ),
            sa.Column("shop_name", sa.String(length=200), nullable=False),
            sa.Column("business_address", sa.Text(), nullable=True),
            sa.Column("pan_number", sa.String(length=512), nullable=True),
            sa.Column(
                "distributor_id",
                sa.Integer(),
                sa.ForeignKey("distributor_profiles.id", ondelete="SET NULL"),
                nullable=True,
            ),
            sa.Column("approval_status", sa.String(length=32), nullable=False, server_default="PENDING"),
        )
        op.create_index("ix_agent_profiles_id", "agent_profiles", ["id"])
        op.create_index("ix_agent_profiles_user_id", "agent_profiles", ["user_id"], unique=True)
        op.create_index("ix_agent_profiles_distributor_id", "agent_profiles", ["distributor_id"])
        op.create_index("ix_agent_profiles_approval_status", "agent_profiles", ["approval_status"])

    # 5. refresh_tokens
    if "refresh_tokens" not in existing_tables:
        op.create_table(
            "refresh_tokens",
            sa.Column("id", sa.Integer(), primary_key=True),
            sa.Column(
                "user_id",
                sa.Integer(),
                sa.ForeignKey("users.id", ondelete="CASCADE"),
                nullable=False,
            ),
            sa.Column("jti", sa.String(length=64), nullable=False),
            sa.Column("token_hash", sa.String(length=64), nullable=False),
            sa.Column("expires_at", sa.DateTime(timezone=True), nullable=False),
            sa.Column("revoked_at", sa.DateTime(timezone=True), nullable=True),
            sa.Column(
                "created_at",
                sa.DateTime(timezone=True),
                nullable=False,
                server_default=sa.func.now(),
            ),
        )
        op.create_index("ix_refresh_tokens_id", "refresh_tokens", ["id"])
        op.create_index("ix_refresh_tokens_user_id", "refresh_tokens", ["user_id"])
        op.create_index("ix_refresh_tokens_jti", "refresh_tokens", ["jti"], unique=True)
        op.create_index("ix_refresh_tokens_token_hash", "refresh_tokens", ["token_hash"], unique=True)
        op.create_index("ix_refresh_tokens_user_revoked", "refresh_tokens", ["user_id", "revoked_at"])

    # 6. wallets
    if "wallets" not in existing_tables:
        op.create_table(
            "wallets",
            sa.Column("id", sa.Integer(), primary_key=True),
            sa.Column(
                "user_id",
                sa.Integer(),
                sa.ForeignKey("users.id", ondelete="CASCADE"),
                nullable=False,
            ),
            sa.Column("currency", sa.String(length=3), nullable=False, server_default="INR"),
            sa.Column("status", sa.String(length=32), nullable=False, server_default="ACTIVE"),
            sa.Column(
                "created_at",
                sa.DateTime(timezone=True),
                nullable=False,
                server_default=sa.func.now(),
            ),
            sa.CheckConstraint("currency = 'INR'", name="ck_wallets_currency_inr"),
        )
        op.create_index("ix_wallets_id", "wallets", ["id"])
        op.create_index("ix_wallets_user_id", "wallets", ["user_id"], unique=True)
        op.create_index("ix_wallets_status", "wallets", ["status"])

    # 7. wallet_ledger
    if "wallet_ledger" not in existing_tables:
        op.create_table(
            "wallet_ledger",
            sa.Column("id", sa.Integer(), primary_key=True),
            sa.Column(
                "wallet_id",
                sa.Integer(),
                sa.ForeignKey("wallets.id", ondelete="RESTRICT"),
                nullable=False,
            ),
            sa.Column("transaction_reference", sa.String(length=64), nullable=False),
            sa.Column("entry_type", sa.String(length=16), nullable=False),
            sa.Column("amount", sa.Numeric(precision=14, scale=2), nullable=False),
            sa.Column("description", sa.Text(), nullable=True),
            sa.Column(
                "created_at",
                sa.DateTime(timezone=True),
                nullable=False,
                server_default=sa.func.now(),
            ),
            sa.CheckConstraint("amount > 0", name="ck_wallet_ledger_amount_positive"),
            sa.CheckConstraint("entry_type IN ('CREDIT', 'DEBIT')", name="ck_wallet_ledger_entry_type"),
        )
        op.create_index("ix_wallet_ledger_id", "wallet_ledger", ["id"])
        op.create_index("ix_wallet_ledger_wallet_id", "wallet_ledger", ["wallet_id"])
        op.create_index("ix_wallet_ledger_transaction_reference", "wallet_ledger", ["transaction_reference"])
        op.create_index("ix_wallet_ledger_wallet_created", "wallet_ledger", ["wallet_id", "created_at"])

    # 8. transactions
    if "transactions" not in existing_tables:
        op.create_table(
            "transactions",
            sa.Column("id", sa.Integer(), primary_key=True),
            sa.Column("transaction_reference", sa.String(length=64), nullable=False),
            sa.Column(
                "user_id",
                sa.Integer(),
                sa.ForeignKey("users.id", ondelete="RESTRICT"),
                nullable=False,
            ),
            sa.Column("service_type", sa.String(length=64), nullable=False),
            sa.Column("amount", sa.Numeric(precision=14, scale=2), nullable=False),
            sa.Column("status", sa.String(length=32), nullable=False, server_default="INITIATED"),
            sa.Column("provider_reference", sa.String(length=128), nullable=True),
            sa.Column(
                "created_at",
                sa.DateTime(timezone=True),
                nullable=False,
                server_default=sa.func.now(),
            ),
            sa.CheckConstraint("amount >= 0", name="ck_transactions_amount_non_negative"),
        )
        op.create_index("ix_transactions_id", "transactions", ["id"])
        op.create_index(
            "ix_transactions_transaction_reference",
            "transactions",
            ["transaction_reference"],
            unique=True,
        )
        op.create_index("ix_transactions_user_id", "transactions", ["user_id"])
        op.create_index("ix_transactions_service_type", "transactions", ["service_type"])
        op.create_index("ix_transactions_status", "transactions", ["status"])
        op.create_index("ix_transactions_user_created", "transactions", ["user_id", "created_at"])
        op.create_index("ix_transactions_status_service", "transactions", ["status", "service_type"])

    # 9. commissions
    if "commissions" not in existing_tables:
        op.create_table(
            "commissions",
            sa.Column("id", sa.Integer(), primary_key=True),
            sa.Column(
                "user_id",
                sa.Integer(),
                sa.ForeignKey("users.id", ondelete="RESTRICT"),
                nullable=False,
            ),
            sa.Column(
                "transaction_id",
                sa.Integer(),
                sa.ForeignKey("transactions.id", ondelete="RESTRICT"),
                nullable=False,
            ),
            sa.Column("commission_amount", sa.Numeric(precision=14, scale=2), nullable=False),
            sa.Column("commission_type", sa.String(length=32), nullable=False),
            sa.Column(
                "created_at",
                sa.DateTime(timezone=True),
                nullable=False,
                server_default=sa.func.now(),
            ),
            sa.CheckConstraint(
                "commission_amount >= 0",
                name="ck_commissions_amount_non_negative",
            ),
        )
        op.create_index("ix_commissions_id", "commissions", ["id"])
        op.create_index("ix_commissions_user_id", "commissions", ["user_id"])
        op.create_index("ix_commissions_transaction_id", "commissions", ["transaction_id"])
        op.create_index("ix_commissions_user_created", "commissions", ["user_id", "created_at"])

    # 10. support_tickets
    if "support_tickets" not in existing_tables:
        op.create_table(
            "support_tickets",
            sa.Column("id", sa.Integer(), primary_key=True),
            sa.Column(
                "user_id",
                sa.Integer(),
                sa.ForeignKey("users.id", ondelete="CASCADE"),
                nullable=False,
            ),
            sa.Column("subject", sa.String(length=200), nullable=False),
            sa.Column("description", sa.Text(), nullable=False),
            sa.Column("priority", sa.String(length=32), nullable=False, server_default="MEDIUM"),
            sa.Column("status", sa.String(length=32), nullable=False, server_default="OPEN"),
            sa.Column(
                "created_at",
                sa.DateTime(timezone=True),
                nullable=False,
                server_default=sa.func.now(),
            ),
        )
        op.create_index("ix_support_tickets_id", "support_tickets", ["id"])
        op.create_index("ix_support_tickets_user_id", "support_tickets", ["user_id"])
        op.create_index("ix_support_tickets_priority", "support_tickets", ["priority"])
        op.create_index("ix_support_tickets_status", "support_tickets", ["status"])
        op.create_index("ix_support_tickets_user_status", "support_tickets", ["user_id", "status"])

    # 11. notifications
    if "notifications" not in existing_tables:
        op.create_table(
            "notifications",
            sa.Column("id", sa.Integer(), primary_key=True),
            sa.Column(
                "user_id",
                sa.Integer(),
                sa.ForeignKey("users.id", ondelete="CASCADE"),
                nullable=False,
            ),
            sa.Column("title", sa.String(length=200), nullable=False),
            sa.Column("message", sa.Text(), nullable=False),
            sa.Column("is_read", sa.Boolean(), nullable=False, server_default=sa.false()),
            sa.Column(
                "created_at",
                sa.DateTime(timezone=True),
                nullable=False,
                server_default=sa.func.now(),
            ),
        )
        op.create_index("ix_notifications_id", "notifications", ["id"])
        op.create_index("ix_notifications_user_id", "notifications", ["user_id"])
        op.create_index("ix_notifications_user_read", "notifications", ["user_id", "is_read"])

    # 12. audit_logs
    if "audit_logs" not in existing_tables:
        op.create_table(
            "audit_logs",
            sa.Column("id", sa.Integer(), primary_key=True),
            sa.Column(
                "user_id",
                sa.Integer(),
                sa.ForeignKey("users.id", ondelete="SET NULL"),
                nullable=True,
            ),
            sa.Column("action", sa.String(length=100), nullable=False),
            sa.Column("module", sa.String(length=64), nullable=False),
            sa.Column("details", sa.Text(), nullable=True),
            sa.Column(
                "created_at",
                sa.DateTime(timezone=True),
                nullable=False,
                server_default=sa.func.now(),
            ),
        )
        op.create_index("ix_audit_logs_id", "audit_logs", ["id"])
        op.create_index("ix_audit_logs_user_id", "audit_logs", ["user_id"])
        op.create_index("ix_audit_logs_action", "audit_logs", ["action"])
        op.create_index("ix_audit_logs_module", "audit_logs", ["module"])
        op.create_index("ix_audit_logs_module_created", "audit_logs", ["module", "created_at"])


def downgrade() -> None:
    op.drop_table("audit_logs")
    op.drop_table("notifications")
    op.drop_table("support_tickets")
    op.drop_table("commissions")
    op.drop_table("transactions")
    op.drop_table("wallet_ledger")
    op.drop_table("wallets")
    op.drop_table("refresh_tokens")
    op.drop_table("agent_profiles")
    op.drop_table("distributor_profiles")
    op.drop_table("customer_profiles")
    op.drop_table("users")
