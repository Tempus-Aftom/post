# Post Blog

A web app to create, edit, delete and list posts (title, description, author).
Built with Node.js, Express, MongoDB (Mongoose) and EJS, following the MVC pattern.

## Structure
- `models/` - Post schema and validation (Model)
- `views/` - EJS page (View)
- `controllers/` - request handling (Controller)
- `routes/`, `config/`, `public/` - URLs, database connection, CSS and client JS

## Run locally
Requires Node.js 20+ and MongoDB (local, or a free MongoDB Atlas cluster).

    npm install
    cp .env.example .env    # set MONGODB_URI
    npm start

Open http://localhost:3000

## Deploy (Render + MongoDB Atlas)
1. Create a free Atlas cluster and a database user, then copy the connection string.
2. In Atlas, Network Access, allow your host's IP addresses (`0.0.0.0/0` is the simplest for a demo; use a strong password).
3. Push this project to GitHub.
4. In Render: New > Web Service, pick the repository, choose the Free instance.
5. Build command: `npm install`. Start command: `npm start`.
6. Add the environment variable `MONGODB_URI`.

A free Render service sleeps after 15 idle minutes, so the first request may take about a minute.

Note: there is no authentication, so anyone with the link can edit or delete posts.

Live demo: _add your link here_
