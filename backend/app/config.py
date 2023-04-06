from pydantic import BaseSettings


class Settings(BaseSettings):
    FRONTEND_URL: str
    NO_REPLY_EMAIL: str
    SENDGRID_API_KEY: str
    ALGORITHM: str
    ACCESS_TOKEN_SECRET_KEY: str
    ACCESS_TOKEN_EXPIRE_DAYS: int
    INVITE_TOKEN_SECRET_KEY: str
    INVITE_TOKEN_EXPIRE_MINUTES: int
    SENDGRID_INVITE_TEMPLATE_ID: str
    POSTGRES_USER_NAME: str
    POSTGRES_PASSWORD: str
    POSTGRES_HOST: str
    POSTGRES_PORT: int
    POSTGRES_DB: str

    class Config:
        env_file = ".env"


settings = Settings()
