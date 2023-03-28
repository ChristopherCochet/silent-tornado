# Use an official Python runtime as a parent image
FROM python:3.11.2

# Set the working directory to /app
WORKDIR /app
COPY pyproject.toml poetry.lock .

# Install Poetry
RUN pip install poetry

RUN poetry config virtualenvs.create false && \
    poetry install --no-root --no-dev

# Copy the rest of the application code into the container
COPY . .

# Expose port 8000 for FastAPI
EXPOSE 8000

# Start the application with Uvicorn in hot reload mode
CMD ["poetry", "run", "uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000", "--reload"]
