from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .config import AuthProviders, settings
from .db import database, models
from .routers import (
    answer,
    auth,
    auth_github,
    auth_passwordless,
    auth_with_username_password,
    company,
    question,
    question_option,
    quiz,
    submission,
    user,
)
from .utils.logger import setup_logger

models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(docs_url=settings.DOCS_URL, redoc_url=settings.REDOC_URL)

origins = [settings.FRONTEND_URL]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

setup_logger()


@app.get("/")
async def health_check() -> str:
    return "Server is running"


auth_providers = settings.AUTH_PROVIDERS


if AuthProviders.PASSWORDLESS.value in auth_providers:
    app.include_router(auth_passwordless.router)
if AuthProviders.GITHUB.value in auth_providers:
    app.include_router(auth_github.router)
if AuthProviders.WITH_USERNAME_PASSWORD.value in auth_providers:
    app.include_router(auth_with_username_password.router)

app.include_router(auth.router)
app.include_router(user.router)
app.include_router(company.router)
app.include_router(quiz.router)
app.include_router(question.router)
app.include_router(question_option.router)
app.include_router(answer.router)
app.include_router(submission.router)
