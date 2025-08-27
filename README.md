# Mini Image Caption Generator

A small Express.js application with an EJS UI that lets authenticated users upload images and create posts with AI-generated captions. The UI is server-rendered with EJS templates — this README focuses on features, tech stack, routes, and usage within the app (no external API instructions).

## Quick summary

- Stack: Node.js, Express, MongoDB (Mongoose), EJS views
- Image hosting helper: ImageKit (integration present in code)
- AI captioning: Google GenAI integration exists in the service layer and is used by the app internally
- Auth: JWT stored in a cookie
- File uploads: `multer` (memory storage)

## Project structure (high level)

- `server.js` — entry point
- `src/app.js` — Express app and route wiring
- `src/service/aiCaptionGenerator.js` — AI caption generation (used by the app)
- `src/service/imagekitSevice.js` — ImageKit upload helper
- `src/db/db.js` — MongoDB connection
- `src/models/` — Mongoose models (`User`, `Post`)
- `src/controllers/` — route handlers
- `src/routes/` — Express routes
- `views/` — EJS templates for pages (index, auth, post)

## Features

- Register / login / logout (server-rendered forms)
- Create, edit, and delete posts from the UI
- Upload images (form upload) and store image URLs
- Generate short social-media-friendly captions for images (AI-generated) and attach them to posts via the UI

## Routes (UI-focused)

Web UI (EJS views)
- GET `/` — home page (list posts)
- GET `/auth/register` — registration form
- POST `/auth/register` — create account
- GET `/auth/login` — login form
- POST `/auth/login` — login
- GET `/auth/logout` — logout
- GET `/post/create` — create post form
- POST `/post/create` — create post (multipart form, `image` file, requires auth)
- GET `/post/edit/:id` — edit form for a post
- POST `/post/edit/:id` — update post (can upload new file or keep existing image)
- POST `/post/delete/:id` — delete post

Internal endpoint used by the UI
- POST `/ai-caption` — internal endpoint the app calls to generate captions from an image upload (used by the UI flow). This endpoint accepts a multipart file named `image` or an `imageUrl` when called within the application.

## Data shape (models)

User
- `username`: string (unique)
- `email`: string (unique)
- `password`: hashed string (hidden in queries by default)

Post
- `image`: string (URL)
- `caption`: string
- `creator`: ObjectId -> `User`

## Install and run (local development)

1. Install dependencies

```powershell
npm install
```

2. Start the app (development)

```powershell
npm run dev
```

Or start in production mode:

```powershell
npm start
```

App defaults to `http://localhost:3000` unless your environment or scripts change the port.

## Notes and next steps

- This README intentionally focuses on the in-app UI and routes. The project contains service integrations (ImageKit and Google GenAI) in the service layer; those are wired into the app and used internally rather than as a public API surface.
- Consider adding client/server validations for file size and MIME type, improving error messages, and adding tests for the main flows.
- If you want, I can add a short `README` section showing how the EJS UI triggers the caption flow, or add a `.env.example` file with placeholders — tell me which and I will add it.

---

Minimal, UI-focused README created as requested.
