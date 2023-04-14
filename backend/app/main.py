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

# We need to whitelist the origins that we want to allow
# to make requests to our API. In this case, we are allowing
# requests from localhost:3000 and localhost:8080.
# Ideally we would want to use environment variables to store
# the origins, but for the sake of simplicity, we will hardcode
# them here for now.
origins = [
    "http://127.0.0.1:3000",
    "http://localhost:3000",
]

models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(docs_url=settings.DOCS_URL, redoc_url=settings.REDOC_URL)

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()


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
