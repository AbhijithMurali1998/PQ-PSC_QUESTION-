# PSC Questions and Answer

Needs Node 20.19+ and MongoDB (local, or a free MongoDB Atlas cluster).

## Run locally
    cd backend
    cp .env.example .env    # edit the values
    npm install
    npm run seed            # sample data + admin account
    npm run dev

In a second terminal:

    cd frontend
    npm install
    npm run dev             # open http://localhost:5173

## Deploy (one Node service, e.g. Render)
- Build: `npm install --prefix frontend && npm run build --prefix frontend && npm install --prefix backend`
- Start: `npm start --prefix backend`
- Set MONGODB_URI and JWT_SECRET in the host's settings.

## Adding content (admin)
Log in via POST /api/auth/login, then send `Authorization: Bearer <token>` to:
- POST /api/subjects `{title, description}`
- POST /api/questions `{subject: <subject id>, question, options: [], answer, explanation}`
- PUT or DELETE /api/subjects/:id and /api/questions/:id
