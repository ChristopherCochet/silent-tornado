import os

from dotenv import load_dotenv
from google.cloud.sql.connector import Connector, IPTypes
from sqlalchemy import Column, DateTime, create_engine, func
from sqlalchemy.engine import Engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import Session, sessionmaker
from sqlalchemy.pool import QueuePool

from ..config import Environment, settings

load_dotenv()


# When using local development, use the service account credentials
if settings.ENVIRONMENT == Environment.DEVELOPMENT.value:
    os.environ["GOOGLE_APPLICATION_CREDENTIALS"] = os.path.join(
        os.path.dirname(os.path.abspath(__file__)), "../../service-account.json"
    )


def connect_to_cloud_sql() -> Engine:
    """
    Initializes a connection pool for a Cloud SQL instance of Postgres.

    Uses the Cloud SQL Python Connector package.
    """

    instance_connection_name = settings.INSTANCE_CONNECTION_NAME
    db_user = settings.DB_USER
    db_pass = settings.DB_PASSWORD
    db_name = settings.DB_NAME

    ip_type = IPTypes.PRIVATE if settings.DB_PRIVATE_IP else IPTypes.PUBLIC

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


def connect_to_local_db():  # pragma: no cover
    """
    Initializes a connection pool for a local Postgres instance.
    """
    SQLALCHEMY_DATABASE_URL = settings.DATABASE_URL
    engine = create_engine(SQLALCHEMY_DATABASE_URL)
    SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    return engine, SessionLocal
