# LeadSpotr

## Description

Leadspotr is a lead-generation marketing tool empowering companies to create engaging multiple choice quizzes, each hosted on a personalized landing page. Quizzes are scored, categorizing leads into low, medium, or high tiers, with each tier triggering a tailored report sent via email in HTML format. Once registered, companies can create quizzes, populate questions with answer choices, and assign scores to each option. For leads, no account is needed—they simply visit the landing page, complete the quiz, and enter an email to receive the custom report post-submission.

## Table of Contents

- [LeadSpotr](#leadspotr)
  - [Description](#description)
  - [Table of Contents](#table-of-contents)
  - [Installation](#installation)
    - [Setting up hosts](#setting-up-hosts)
    - [Setting up database](#setting-up-database)
    - [Setting up email client](#setting-up-email-client)
    - [Authentication](#authentication)
    - [Installing dependencies and running the app](#installing-dependencies-and-running-the-app)
      - [Warning for Apple Silicon](#warning-for-apple-silicon)
  - [How to use the LeadSpotr](#how-to-use-leadspotr)
  - [License](#license)

## Installation

The repository consists of a frontend and a backend folder. The frontend is created with Next.js and the backend is created with Python and FastAPI. There are several environment variables that need to be set up in order to run the application. The environment variables are listed in the env.example files in the frontend and backend folders.

### Setting up hosts

To run the app locally, you will need to add the following lines to your hosts file (https://www.howtogeek.com/27350/beginner-geek-how-to-edit-your-hosts-file/):

```
127.0.0.1       api.leadspotr.local
127.0.0.1       app.leadspotr.local
```

### Setting up database

We highly recommend setting up a database for the backend. The backend is configured to use a PostgreSQL database. A database is created for you, when you run the docker-compose file.

### Setting up email client

The backend uses a email client to send emails. By default, we use a FakeSender to json dump the emails to the console [email.py](./backend/app/utils/email.py). If you would like to use a real email client, we also have an example of a SendGrid client.

### Authentication

The app supports three types of authentication, passwordless (magic link), email-password and Github login. If you would like to use Github login, you need to follow the steps in the [Github OAuth documentation](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/creating-an-oauth-app). You will need to set the following environment variables:

```
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
```

### Installing dependencies and running the app

First, you need to install Docker Desktop using this [link](https://www.docker.com/get-started/). Open Docker Desktop, as it will need to be running in the background.

You can then use docker-compose to run the app locally. The docker-compose file runs three containers: frontend, backend, and database. The database is a PostgreSQL database. The frontend and backend containers are built using the Dockerfiles in the frontend and backend folders. The frontend container uses the Next.js development server and the backend container uses uvicorn to run the FastAPI server.

Run the following command to build the containers:

```
COMPOSE_DOCKER_CLI_BUILD=1 DOCKER_BUILDKIT=1 docker compose build
```

Run the following command to start the containers:

```
docker compose up
```

Once the containers are running and ready, you can access the frontend at http://app.leadspotr.local:3000 and the backend at http://api.leadspotr.local:8000/docs.

#### Warning for Apple Silicon

If you are using a machine with an Apple Silicon, you need to add the following argument to the start of the docker compose commands:

```
DOCKER_DEFAULT_PLATFORM=linux/amd64 COMPOSE_DOCKER_CLI_BUILD=1 DOCKER_BUILDKIT=1 docker compose build
```

and

```
DOCKER_DEFAULT_PLATFORM=linux/amd64 docker compose up
```

There is a caveat adding this argument. This will force docker to use the amd64 architecture instead of the arm64 architecture. This causes Next.js to run significantly slower than on local development.

## How to use LeadSpotr

LeadSpotr offers both a web application and a RESTful API. If you ran `docker compose up` a database will be created and configured automatically. You can then access the web interface at http://app.leadspotr.local:3000. You can create an account at http://app.leadspotr.local:3000/auth/signup and get started with creating quizzes.

For developers who prefer working directly with the API, comprehensive documentation is available through Swagger UI at http://api.leadspotr.local:8000/docs. This interactive interface enables you to test endpoints directly or generate curl commands for your own implementations.

Before making API calls, you'll need to authenticate using one of these endpoints:

```http
POST /auth/passwordless/signup
POST /auth/with-email-password/signup
GET /auth/github/request-login
```

Once authenticated, you can verify your session status by sending a request to `/me`. The API provides all the functionality needed to manage quizzes programmatically, making it suitable for both web and programmatic access.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details
