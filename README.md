# CineVerse

> Stories worth seeing. Moments worth sharing.

CineVerse is one full-stack cinema website built as a set of practical lab stages. The final version has a React/Vite interface, an Express REST API, MongoDB persistence, an optional array-backed CRUD stage, a TMDB Now Playing page, and Postman requests.

## Folder tree

```text
cineverse/
├── client/
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── api.js
│       ├── App.jsx
│       ├── main.jsx
│       ├── styles.css
│       ├── components/
│       │   ├── ErrorMessage.jsx
│       │   ├── Footer.jsx
│       │   ├── Header.jsx
│       │   ├── Loader.jsx
│       │   ├── MovieCard.jsx
│       │   └── MovieForm.jsx
│       └── pages/
│           ├── About.jsx
│           ├── AddMovie.jsx
│           ├── Contact.jsx
│           ├── Home.jsx
│           ├── Movies.jsx
│           └── NowPlaying.jsx
├── server/
│   ├── .env.example
│   ├── models/Movie.js
│   ├── routes/
│   │   ├── movies.array.js
│   │   └── movies.js
│   ├── seed.js
│   ├── server.js
│   └── package.json
├── postman/CineVerse.postman_collection.json
├── .gitignore
├── package.json
└── README.md
```

## Features

- Six React Router pages: Home, Movies, Now Playing, Add Movie, About, and Contact.
- Cinema styling with a dark palette, gold highlights, responsive movie cards, ratings, and showtime chips.
- Movie cards receive movie data through props, keep their Like state locally, and call the parent's Book Ticket handler. The header shows the ticket count.
- Contact form uses controlled inputs and displays field-level validation and a success message.
- Now Playing fetches TMDB data with loading, error, and search states. Set a TMDB key in the client environment file; the page explains the missing-key case.
- Movies page fetches this project's API and supports add, edit, and delete. The edit dialog reuses MovieForm.
- Express has health and about routes, CORS, array CRUD for the practical, and MongoDB CRUD for the final app.

## Tech stack

React 18, Vite, React Router, Fetch API, plain CSS, Node.js, Express, Mongoose, MongoDB, Postman, Git.

## Setup

Install a current Node.js LTS release and MongoDB Community Server, or create a MongoDB Atlas database. In the project root, install the root helper and each app's dependencies:

```bash
npm install
npm install --prefix server
npm install --prefix client
```

Create local environment files from the examples. Do not commit these files.

```bash
Copy-Item server/.env.example server/.env
Copy-Item client/.env.example client/.env
```

Set `MONGO_URI` in `server/.env`. For a local MongoDB server, the example URI is ready to use. Get a TMDB API key from [The Movie Database](https://www.themoviedb.org/settings/api) and set `VITE_TMDB_KEY` in `client/.env`. Vite reads environment values when it starts, so restart the client after changing the key.

### Environment variables

| File | Variable | Purpose |
|---|---|---|
| `server/.env` | `PORT` | API port; defaults to 5001 |
| `server/.env` | `MONGO_URI` | MongoDB connection string; required for MongoDB mode |
| `client/.env` | `VITE_API_URL` | API origin; defaults to `http://localhost:5001` |
| `client/.env` | `VITE_TMDB_KEY` | TMDB key used by Now Playing |

Never commit `.env` files or share a private database URL. A `VITE_` key is included in browser code; use a restricted TMDB key and understand that it is visible to site visitors.

### Start the MongoDB app

Seed the six sample movies once, then run both apps in separate terminals:

```bash
npm run seed
npm run dev:server
npm run dev:client
```

The API runs on `http://localhost:5001`; Vite runs on `http://localhost:5173`. Or run `npm run dev` at the root to start both together after installing the root dependencies.

If `MONGO_URI` is set, the server connects to MongoDB and keeps data after restart. If it is missing, the server starts in the in-memory Practical 9 mode automatically, so you can explore the app without setting up a database first. Array data resets when the server restarts. To force a stage regardless of the environment, change the `movieRoutes` selection in `server/server.js` to `mongoMovies` or `arrayMovies`; restart the server after switching.

## API endpoints

| Request | Method | Expected status | Notes |
|---|---|---:|---|
| `/` | GET | 200 | Plain text API welcome |
| `/about` | GET | 200 | Plain text about CineVerse |
| `/api/health` | GET | 200 | JSON health status |
| `/api/movies` | GET | 200 | Return all movies |
| `/api/movies/:id` | GET | 200 / 400 / 404 | Fetch one movie; invalid Mongo id is 400, missing movie is 404 |
| `/api/movies` | POST | 201 / 400 | Create a validated movie |
| `/api/movies/:id` | PUT | 200 / 400 / 404 | Update and validate a movie |
| `/api/movies/:id` | DELETE | 200 / 400 / 404 | Delete a movie |

Movie fields: `title`, `genre`, `language`, `duration` (minutes), `rating` (0–10), `releaseDate`, `posterUrl`, `showTimes` (array of strings), and `ticketPrice` (zero or more).

## Postman

Import `postman/CineVerse.postman_collection.json` into Postman and start the server. The collection includes health, list, create, read-one, update, delete, missing-id, malformed-id, and invalid-body requests. The create request saves its ID as a collection variable for the following CRUD requests. Run the requests in order for a complete create/read/update/delete demonstration. Attach screenshots of successful response bodies and status codes here:

```text
Screenshots: add your Postman screenshots to this section before submission.
```

## How It Works

```text
React page or form  →  fetch() in client/src/api.js  →  Express route
                                                   →  Mongoose model
                                                   →  MongoDB collection
```

The Movies page requests `GET /api/movies`. Add Movie sends a JSON `POST`; Edit sends `PUT`; Delete sends `DELETE`. Express parses JSON and routes the request. Mongoose checks the schema and reads or writes the MongoDB collection. The response returns to React, which updates the screen. CORS lets the development client on port 5173 call the API on port 5001.

## Viva Questions and Answers

1. **What is a component?** A component is a reusable piece of UI. `MovieCard` renders one movie and is reused across multiple pages.
2. **What are props?** Props are values passed from a parent to a child. For example, the parent passes `movie` and `onBook` into `MovieCard`.
3. **What is state?** State is data that changes while the app runs. React rerenders when ticket count, liked status, form values, or fetched movies change.
4. **Why use React Router?** It maps browser paths to page components so the app can show multiple views without reloading the whole site.
5. **How does form validation work?** Contact and movie forms read controlled input state, check rules on submit, and show errors beside the fields that need correction.
6. **What do `useEffect` and `fetch` do?** `useEffect` runs the TMDB or API load when a page opens. `fetch` sends the HTTP request and returns a promise with the response.
7. **What is an Express route?** A route connects an HTTP method and URL to server code, such as `GET /api/movies`.
8. **What is REST and CRUD?** REST uses standard HTTP requests to work with resources. CRUD means Create, Read, Update, and Delete, represented here by POST, GET, PUT, and DELETE.
9. **Why do status codes matter?** They tell the caller what happened: 200 success, 201 created, 400 invalid request, and 404 resource not found.
10. **What is a Mongoose schema?** A schema describes document fields and validation rules before documents are stored in MongoDB.
11. **How does Postman help?** Postman sends API requests without the React UI, so we can inspect status codes, response JSON, and failure cases directly.
12. **Why use Git?** Git records project changes in commits, supports branches for isolated work, and lets a team share code through GitHub.

## Git and GitHub practical

Example staged commit history (make each commit after the matching stage is complete):

```bash
git init
git add .gitignore package.json client/package.json client/vite.config.js client/index.html
git commit -m "chore: set up CineVerse React and Express project"
git add client/src/main.jsx client/src/App.jsx client/src/components/Header.jsx client/src/components/Footer.jsx client/src/styles.css
git commit -m "feat: add site shell and page routing"
git add client/src/pages/Contact.jsx
git commit -m "feat: build validated contact form"
git add client/src/components/MovieCard.jsx client/src/components/Loader.jsx client/src/components/ErrorMessage.jsx client/src/pages/Home.jsx client/src/pages/NowPlaying.jsx client/.env.example
git commit -m "feat: add movie cards and TMDB now playing"
git add server/server.js server/package.json server/.env.example
git commit -m "feat: add Express server and health routes"
git add server/routes/movies.array.js
git commit -m "feat: implement in-memory movie CRUD"
git add server/models/Movie.js server/routes/movies.js server/seed.js
git commit -m "feat: add MongoDB movie model and seed data"
git add postman/CineVerse.postman_collection.json
git commit -m "test: add Postman CRUD and negative cases"
git add client/src/api.js client/src/pages/Movies.jsx client/src/pages/AddMovie.jsx client/src/components/MovieForm.jsx
git commit -m "feat: connect React movie management to API"
git add client/src/pages/About.jsx
git commit -m "feat: add theatre about page"
git add client/src/components/Header.jsx client/src/pages/Home.jsx
git commit -m "feat: add ticket counter and home booking actions"
git add README.md
git commit -m "docs: explain setup API and viva topics"
git add client/src/styles.css
git commit -m "style: polish responsive cinema layout"
```

Branch and merge example:

```bash
git switch -c feature/contact-validation
# Make the contact form improvement, then save it:
git add client/src/pages/Contact.jsx
git commit -m "fix: improve contact form validation"
git switch main
git merge feature/contact-validation
git remote add origin https://github.com/YOUR-USERNAME/cineverse.git
git push -u origin main
```

Replace the example GitHub URL with your own repository URL. If the repository already has a remote, skip `git remote add origin`.

## Practical mapping

| Practical | Files and pages |
|---|---|
| P6 Forms and routing | `client/src/App.jsx`, `client/src/pages/Contact.jsx`, `client/src/components/Header.jsx` |
| P7 Public API | `client/src/pages/NowPlaying.jsx`, `client/src/components/MovieCard.jsx`, `client/.env.example` |
| P8 Express | `server/server.js`, `server/package.json` |
| P9 Array CRUD | `server/routes/movies.array.js`, route switch in `server/server.js` |
| P10 MongoDB | `server/models/Movie.js`, `server/routes/movies.js`, `server/seed.js` |
| P11 Postman | `postman/CineVerse.postman_collection.json`, README Postman section |
| P12 React + Express | `client/src/api.js`, `client/src/pages/Movies.jsx`, `client/src/pages/AddMovie.jsx`, `client/src/components/MovieForm.jsx` |
| P13 Git and GitHub | `.gitignore`, README Git and GitHub practical section |
| P14 Mini project | Entire project; flow and viva section in this README |

## Submission checklist — Monday 30 Nov 2026

- [ ] Practical file / lab write-up
- [ ] Source code for this single CineVerse project
- [ ] Working CRUD demo, including persistence after restarting the MongoDB server
- [ ] Postman screenshots and saved collection results
- [ ] GitHub repository link
