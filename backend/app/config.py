from pydantic import BaseSettings


class Settings(BaseSettings):
    # Server
    FRONTEND_URL: str
    DOCS_URL: str
    REDOC_URL: str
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
    POSTGRES_USER_NAME: str
    POSTGRES_PASSWORD: str
    POSTGRES_HOST: str
    POSTGRES_PORT: int
    POSTGRES_DB: str
    # GOOGLE_APPLICATION_CREDENTIALS: str

    class Config:
        env_file = ".env"


settings = Settings()
