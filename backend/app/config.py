from pydantic import BaseSettings


class Settings(BaseSettings):
    NO_REPLY_EMAIL: str
    SENDGRID_API_KEY: str
    SECRET_KEY: str
    ALGORITHM: str
    ACCESS_TOKEN_EXPIRE_MINUTES: int

    class Config:
        env_file = ".env"


settings = Settings()
