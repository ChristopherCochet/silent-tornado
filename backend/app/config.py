from pydantic import BaseSettings


class Settings(BaseSettings):
    # Server
    FRONTEND_URL: str
    DOCS_URL: str
    REDOC_URL: str
    # Auth
    AUTH_TOKEN_COOKIE_NAME: str
    COOKIE_DOMAIN: str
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
