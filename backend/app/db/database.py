from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from ..config import settings

# from google.cloud.sql.connector import Connector, IPTypes
# from dotenv import load_dotenv
# import os

# load_dotenv()

SQLALCHEMY_DATABASE_URI = f"postgresql://{settings.DB_USER}:{settings.DB_PASSWORD}@{settings.INSTANCE_CONNECTION_NAME}:{settings.DB_PORT}/{settings.DB_NAME}"

engine = create_engine(SQLALCHEMY_DATABASE_URI)

# os.environ["GOOGLE_APPLICATION_CREDENTIALS"] = os.path.join(
#     os.path.dirname(os.path.abspath(__file__)), "../../service-account.json"
# )


# # Cloud SQL Python Connector creator function
# def getconn():
#     # if env var PRIVATE_IP is set to True, use private IP Cloud SQL connections
#     ip_type = IPTypes.PRIVATE if os.getenv("PRIVATE_IP") is True else IPTypes.PUBLIC
#     # if env var DB_IAM_USER is set, use IAM database authentication
#     user, enable_iam_auth = (
#         (os.getenv("DB_IAM_USER"), True)
#         if os.getenv("DB_IAM_USER")
#         else (os.getenv("DB_USER"), False)
#     )
#     # initialize Cloud SQL Python connector object
#     with Connector(ip_type=ip_type, enable_iam_auth=enable_iam_auth) as connector:
#         conn = connector.connect(
#             os.getenv("INSTANCE_CONNECTION_NAME"),
#             "pg8000",
#             user=user,
#             password=os.getenv("DB_PASSWORD", ""),
#             db=os.getenv("DB_NAME"),
#         )
#         return conn


# SQLALCHEMY_DATABASE_URL = "postgresql+pg8000://"

# engine = create_engine(SQLALCHEMY_DATABASE_URL, creator=getconn)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
