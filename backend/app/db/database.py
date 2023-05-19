from sqlalchemy import Column, DateTime, create_engine, func
from sqlalchemy.orm import sessionmaker, Session
from sqlalchemy.engine import Engine
from google.cloud.sql.connector import Connector, IPTypes
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.pool import QueuePool
from dotenv import load_dotenv
import os
from ..config import Environment, settings

load_dotenv()

# When using local development, use the service account credentials
if settings.ENVIRONMENT == Environment.DEVELOPMENT.value:
    os.environ["GOOGLE_APPLICATION_CREDENTIALS"] = os.path.join(
        os.path.dirname(os.path.abspath(__file__)), "../../service-account.json"
    )


def connect_with_connector() -> Engine:
    """
    Initializes a connection pool for a Cloud SQL instance of Postgres.

    Uses the Cloud SQL Python Connector package.
    """
    # Note: Saving credentials in environment variables is convenient, but not
    # secure - consider a more secure solution such as
    # Cloud Secret Manager (https://cloud.google.com/secret-manager) to help
    # keep secrets safe.

    instance_connection_name = os.environ[
        "INSTANCE_CONNECTION_NAME"
    ]  # e.g. 'project:region:instance'
    db_user = os.environ["DB_USER"]  # e.g. 'my-db-user'
    db_pass = os.environ["DB_PASSWORD"]  # e.g. 'my-db-password'
    db_name = os.environ["DB_NAME"]  # e.g. 'my-database'

    ip_type = IPTypes.PRIVATE if os.environ.get("DB_PRIVATE_IP") else IPTypes.PUBLIC

    # initialize Cloud SQL Python Connector object
    connector = Connector()

    connection_pool = create_engine(
        "postgresql+pg8000://",
        creator=lambda: connector.connect(
            instance_connection_name,
            "pg8000",
            user=db_user,
            password=db_pass,
            db=db_name,
            ip_type=ip_type,
        ),
        poolclass=QueuePool,
        pool_size=5,
        max_overflow=10,
    )

    # Create a sessionmaker for the engine
    SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=connection_pool)

    return connection_pool, SessionLocal


engine, SessionLocal = connect_with_connector()


def get_db() -> Session:
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


class Base(declarative_base()):
    __abstract__ = True
    created_at = Column(DateTime(timezone=True), default=func.now())
    updated_at = Column(
        DateTime(timezone=True), default=func.now(), onupdate=func.now()
    )
