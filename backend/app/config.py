import os
from enum import Enum

from pydantic import BaseSettings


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


class AuthProviders(Enum):
    GITHUB = "github"
    PASSWORDLESS = "passwordless"
    WITH_EMAIL_PASSWORD = "with_email_password"


auth_providers = {
    AuthProviders.GITHUB.value,
    AuthProviders.PASSWORDLESS.value,
    AuthProviders.WITH_EMAIL_PASSWORD.value,
}

features = {
    "upload_file" : environment == Environment.PRODUCTION.value,
}


class Settings(BaseSettings):
    # General
    ENVIRONMENT: str = environment
    DOMAIN: str = domain
    BACKEND_URL: str = backend_url
    FRONTEND_URL: str = frontend_url
    DOCS_URL: str = "/docs"
    REDOC_URL: str = "/redoc"
    # Auth
    AUTH_PROVIDERS: set = auth_providers
    AUTH_TOKEN_COOKIE_NAME: str
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_SECRET_KEY: str
    ACCESS_TOKEN_EXPIRE_DAYS: int = 30
    INVITE_TOKEN_SECRET_KEY: str
    INVITE_TOKEN_EXPIRE_MINUTES: int = 5
    # Sendgrid
    SENDGRID_API_KEY: str = None
    NO_REPLY_EMAIL: str = None
    SENDGRID_SIGNUP_TEMPLATE_ID: str = None
    SENDGRID_LOGIN_TEMPLATE_ID: str = None
    SENDGRID_INVITE_TEMPLATE_ID: str = None
    SENDGRID_TIER_PDF_TEMPLATE_ID: str = None
    # Database
    DB_USER: str
    DB_PASSWORD: str
    DB_HOST: str
    DB_PORT: int
    DB_NAME: str
    DB_PRIVATE_IP: str = None
    # Google Cloud Storage
    GOOGLE_STORAGE_BUCKET: str = None
    GOOGLE_CLOUD_PROJECT: str = None
    MAX_FILE_SIZE: int
    # Github OAuth
    GITHUB_CLIENT_ID: str = None
    GITHUB_CLIENT_SECRET: str = None

    FEATURES: dict[str, bool] = features

    class Config:
        env_file = ".env"


settings = Settings()
