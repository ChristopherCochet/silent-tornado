# LeadSpotr

## Description

Leadspotr is a lead-generation marketing tool empowering companies to create engaging multiple choice quizzes, each hosted on a personalized landing page. Quizzes are scored, categorizing leads into low, medium, or high tiers, with each tier triggering a tailored report sent via email in HTML format. Once registered, companies can create quizzes, populate questions with answer choices, and assign scores to each option. For leads, no account is needed—they simply visit the landing page, complete the quiz, and enter an email to receive the custom report post-submission.

## Table of Contents

- [Installation](#installation)

  - [Setting up hosts](#setting-up-hosts)
  - [Setting up database](#setting-up-database)
    - [Local PostgreSQL database](#local-postgresql-database)
    - [CloudSQL](#cloudsql)
  - [Setting up email client](#setting-up-email-client)
  - [Installing dependencies and running the app](#installing-dependencies-and-running-the-app)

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

We highly recommend settings up a database for the backend. The backend is configured to use a PostgreSQL database. You can set up a PostgreSQL database locally or use a cloud service such as CloudSQL. The database connection string should be added to the environment variables in the backend folder.

#### Local PostgreSQL database

To create a local PostgreSQL database, you can follow the instructions here: https://www.docker.com/blog/how-to-use-the-postgres-docker-official-image/

#### CloudSQL

If you are using a Cloud SQL instance on Google Cloud, you can follow the instructions here: https://cloud.google.com/sql/docs/postgres/quickstart
You need to create a service account and download the JSON key file. The JSON key file should be placed in the backend folder and the path to the file should be added to the environment variables in the backend folder.

### Setting up email client

The backend uses SendGrid to send emails. You can create a free account on SendGrid and add the API key to the environment variables in the backend folder. Alternatively, on local development you can use the FakeEmailClient to json dump the emails to the console [email.py](./backend/app/utils/email.py).

### Setting up file storage

The backend uses Google Cloud Storage to store images. You can create a bucket on Google Cloud Storage and add the bucket name to the environment variables in the backend folder. You can follow the instructions here: https://cloud.google.com/storage/docs/creating-buckets

### Installing dependencies and running the app

To run the frontend, navigate to the frontend folder and run the following commands:

```
yarn install
yarn dev
```

To run the backend, navigate to the backend folder and run the following commands:

```
poetry install
poetry shell
uvicorn main:app --reload
```

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details
