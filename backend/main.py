from fastapi import FastAPI

app = FastAPI()


@app.get("/")
async def health_check():
    return "Server is running at port 8000"