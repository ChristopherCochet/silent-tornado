from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# We need to whitelist the origins that we want to allow
# to make requests to our API. In this case, we are allowing
# requests from localhost:3000 and localhost:8080. 
# Ideally we would want to use environment variables to store
# the origins, but for the sake of simplicity, we will hardcode
# them here for now. 
origins = [
    "http://localhost",
    "http://localhost:3000",
    "http://localhost:8080",
]    

app = FastAPI()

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

@app.get("/quiz/{quiz_id}")
async def get_quiz(quiz_id: int):
    return {"quiz": quiz_id}
