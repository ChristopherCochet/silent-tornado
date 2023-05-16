# Use an official Python runtime as a parent image
FROM python:3.11.2-slim-buster

ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1
ENV HOST=127.0.0.1
ENV PORT=8000
ENV WORKERS=4

# Set the working directory to /app
WORKDIR /app

# Install system dependencies
RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        libpango-1.0-0 \
        libpangoft2-1.0-0 \
        && rm -rf /var/lib/apt/lists/*

# Copy only the necessary files for Poetry installation
COPY pyproject.toml poetry.lock ./

# Install Poetry and project dependencies
RUN pip install --no-cache-dir poetry \
    && poetry config virtualenvs.create false \
    && poetry install --no-interaction --no-ansi --no-dev

# Copy the rest of the application code into the container
COPY . .

# Expose the specified port for FastAPI
EXPOSE $PORT

# Start the application with Uvicorn in production mode, using environment variable references
CMD ["poetry", "run", "uvicorn", "main:app", "--host", "$HOST", "--port", "$PORT", "--workers", "$WORKERS", "--log-level", "info"]
