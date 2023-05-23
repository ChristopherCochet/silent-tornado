from .config import settings
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routers import (
    user,
    quiz,
    auth,
    company,
    question,
    question_option,
    answer,
    submission,
)
from .db import models, database

models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(docs_url=settings.DOCS_URL, redoc_url=settings.REDOC_URL)

origins = [
    "https://app.leadspotr.com",
    "http://app.leadspotr.com",
    "http://app.leadspotr.local",
    "http://app.leadspotr.local:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def health_check():
    return "Server is running at port 8000"


app.include_router(auth.router)
app.include_router(user.router)
app.include_router(company.router)
app.include_router(quiz.router)
app.include_router(question.router)
app.include_router(question_option.router)
app.include_router(answer.router)
app.include_router(submission.router)
