from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from google.cloud.sql.connector import Connector
import pg8000
import os


from ..config import settings


SQLALCHEMY_DATABASE_URI = f"postgresql://{settings.POSTGRES_USER_NAME}:{settings.POSTGRES_PASSWORD}@{settings.POSTGRES_HOST}:{settings.POSTGRES_PORT}/{settings.POSTGRES_DB}"

engine = create_engine(SQLALCHEMY_DATABASE_URI)

# os.environ["GOOGLE_APPLICATION_CREDENTIALS"] = settings.GOOGLE_APPLICATION_CREDENTIALS

# connector = Connector()

# def getconn() -> pg8000.connect:
#     conn = connector.connect(
#         settings.POSTGRES_HOST,
#         "pg8000",
#         user=settings.POSTGRES_USER_NAME,
#         password=settings.POSTGRES_PASSWORD,
#         db=settings.POSTGRES_DB,
#     )
#     return conn


# engine = create_engine(
#     "postgresql+pg8000://",
#     creator=getconn,
#     echo=True,
# )

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
