# Internship Application Tracker

A backend-focused app to track internship applications: add, search, filter, edit, and delete applications, with a dashboard showing basic stats.

Built to practice core backend skills: Express routing, custom middleware, EJS views, and MongoDB/Mongoose. No frontend framework, no authentication — by design (see Scope).

## Screenshot

![Dashboard](Dashboard.png)
![Applications](Applications.png)
![Add new Application](add_new.png)
![View Application](view_application.png)


## Features

- Dashboard with counts: total, applied, interview scheduled, rejected, accepted
- Create, view, edit, delete applications
- Search by company name or job title
- Filter by status
- Server-side validation on required fields
- Custom 404 page and centralized error handling

## Tech Stack

- Node.js + Express.js
- EJS (server-rendered views)
- MongoDB + Mongoose
- HTML/CSS (no framework)
- `method-override` (lets HTML forms send PUT/DELETE)

## Scope

Not included, on purpose: authentication, sessions, JWT, file uploads, aggregation pipelines. This project is scoped to core Express/Mongoose/middleware fundamentals only.

## Folder Structure
├── server.js                 # entry point
├── models/Application.js     # Mongoose schema
├── routes/
│   ├── dashboard.js
│   └── applications.js
├── middleware/
│   ├── logger.js              # runs on every request
│   ├── validateApplication.js # checks input before saving
│   ├── findApplication.js     # loads record by id, 404 if missing
│   └── errorHandler.js        # central error handler
├── views/                    # EJS templates
└── public/css/style.css
## Routes

| Method | Path                    | Purpose |
|--------|--------------------------|---------|
| GET    | /dashboard               | Stats overview |
| GET    | /applications            | List all, supports `?search=` and `?status=` |
| GET    | /applications/new        | Add form |
| POST   | /applications             | Create |
| GET    | /applications/:id        | View one |
| GET    | /applications/:id/edit   | Edit form |
| PUT    | /applications/:id        | Update |
| DELETE | /applications/:id        | Delete |

## Setup

```bash
git clone <your-repo-url>
cd internship-tracker
npm install
```

Set your database connection (or run MongoDB locally on the default port):

```bash
export MONGO_URI="your-mongodb-connection-string"
```

Run it:

```bash
npm run dev
```

Visit `http://localhost:3000`.

## Design Notes

- **method-override**: HTML forms can't send PUT/DELETE directly. This lets a form submit to `?_method=PUT` and Express treats it as a PUT request.
- **validateApplication middleware**: checks input before the database call, so the form can re-show the user's entries with a clear error instead of a raw database error.
- **findApplication middleware**: one place to check "does this record exist," reused across view/edit/update/delete instead of repeating the check four times.
- **No aggregation pipeline for stats**: `countDocuments()` per status is enough here and keeps the project within its stated scope.