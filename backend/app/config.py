from pydantic import BaseSettings
from enum import Enum
import os

if os.path.isfile(".env"):
    print(".env file exists")
else:
    print(".env file does not exist")


class Environment(Enum):
    DEVELOPMENT = "development"
    PRODUCTION = "production"


environment = os.environ.get("APP_ENV", Environment.DEVELOPMENT.value)

env_configs = {
    "development": {
        "domain": "leadspotr.local",
        "backend_url": "http://api.leadspotr.local:8000",
        "frontend_url": "http://app.leadspotr.local:3000",
    },
    "production": {
        "domain": "leadspotr.com",
        "backend_url": "https://api.leadspotr.com",
        "frontend_url": "https://app.leadspotr.com",
    },
}

domain = env_configs[environment]["domain"]
backend_url = env_configs[environment]["backend_url"]
frontend_url = env_configs[environment]["frontend_url"]


class Settings(BaseSettings):
    # General
    ENVIRONMENT: str = environment
    DOMAIN: str = domain
    BACKEND_URL: str = backend_url
    FRONTEND_URL: str = frontend_url
    DOCS_URL: str = environment == Environment.DEVELOPMENT.value and "/docs" or None
    REDOC_URL: str = environment == Environment.DEVELOPMENT.value and "/redoc" or None
    # Auth
    AUTH_TOKEN_COOKIE_NAME: str
    ALGORITHM: str
    ACCESS_TOKEN_SECRET_KEY: str
    ACCESS_TOKEN_EXPIRE_DAYS: int
    INVITE_TOKEN_SECRET_KEY: str
    INVITE_TOKEN_EXPIRE_MINUTES: int
    # Sendgrid
    SENDGRID_API_KEY: str
    NO_REPLY_EMAIL: str
    SENDGRID_INVITE_TEMPLATE_ID: str
    # Database
    DB_USER: str
    DB_PASSWORD: str
    INSTANCE_CONNECTION_NAME: str
    DB_PORT: int
    DB_NAME: str
    # Google Cloud Storage
    GOOGLE_STORAGE_BUCKET: str
    GOOGLE_CLOUD_PROJECT: str
    MAX_FILE_SIZE: int

    class Config:
        env_file = ".env"


settings = Settings()
