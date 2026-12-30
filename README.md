# PQ – PSC Questions and Answers

A web app for practising Public Service Commission (PSC) exam questions. Browse subjects, try multiple-choice questions, check answers with explanations and save questions to revise later.

## Features

- Sign up, log in and log out
- Browse questions by subject
- View the correct answer and explanation
- Save and remove questions (login required)
- Admin page to add subjects and questions
- Mock tests (coming soon)

## Tech stack

| Part | Tools |
| --- | --- |
| Frontend | React, Vite, React Router, Bootstrap |
| Backend | Node.js, Express |
| Database | MongoDB with Mongoose |
| Security | bcrypt password hashing, JWT login, rate limiting on signup and login |

## How it works

```
Browser (React)  →  REST API (Express)  →  MongoDB
```

1. The React pages request data from `/api`.
2. Express checks the request, then reads or writes MongoDB.
3. After login the browser keeps a token (valid for 7 days) and sends it with requests that need an account.

## Project structure

```
backend/
  server.js       API routes
  models.js       User, Subject and Question schemas
  seed.js         sample questions
  make-admin.js   gives a user the admin role
frontend/
  src/pages/       navigation, home, login, signup
  src/components/  dashboard, subjects, questions, saved, admin
  src/api.js       calls to the backend
```

## Getting started

You need Node.js 20.19 or newer and MongoDB (Community Server locally, or MongoDB Atlas). MongoDB Compass is optional, for viewing the data.

**1. Backend**

```bash
cd backend
npm install
cp .env.example .env
```

On Windows Command Prompt, use `copy .env.example .env`.

Edit `.env`:

| Name | Meaning |
| --- | --- |
| `PORT` | API port, default `5000` |
| `MONGODB_URI` | database link, e.g. `mongodb://127.0.0.1:27017/psc` |
| `JWT_SECRET` | random text of 32 characters or more |

```bash
npm run seed    # add 3 sample questions
npm run dev     # start the API
```

**2. Frontend** (in a second terminal)

```bash
cd frontend
npm install
npm run dev
```

Open the address Vite prints, usually `http://localhost:5173`.

## Making an admin

Sign up on the site, then run this in `backend`:

```bash
npm run make-admin -- you@example.com
```

Log out, log in again and open **your name → Admin**.

## API

| Method | Route | Access | Purpose |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | public | create an account |
| POST | `/api/auth/login` | public | log in |
| GET | `/api/subjects` | public | list subjects |
| POST | `/api/subjects` | admin | add a subject |
| GET | `/api/questions?subject=ID` | public | list questions |
| GET | `/api/questions/:id` | public | one question |
| POST | `/api/questions` | admin | add a question |
| DELETE | `/api/questions/:id` | admin | delete a question |
| GET | `/api/saved` | user | list saved questions |
| PUT | `/api/saved/:id` | user | save a question |
| DELETE | `/api/saved/:id` | user | remove a saved question |

## Deployment

```bash
cd frontend
npm run build
cd ../backend
npm start
```

The backend also serves the built website. Set the same environment values on your host, keep a `.env` file there (`npm start` reads it), and use HTTPS.
