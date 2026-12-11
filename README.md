# the noted. project

A tiny, highly curated, deeply self-important book collection with a tarot reading you didn't ask for. Every six months a new "era" drops: five books, three moods, one deck of cards. The current era is **the looking glass era**.

Built with **MySQL + Express** (`api/`) and **React + Vite** (`web/`) for MDIA 4294 by Aleah Braet-Wozak.

## Features

**The public site** (`/`)
- **The looking glass era:** three tarot mood cards (The Lovers, The Moon, The Fool) that flip over and filter the collection by mood
- **The collection:** a fanned deck of five mystery cards. Click once to reveal the cover, click again to open the book
- **The book modal:** the full breakdown, a mood badge, tarot / sign / movie / song stat chips, a recovery-time meter and the book's moodboard. Arrow keys flip through the collection and Esc closes it
- **Pull your card:** a four-question personality quiz that matches you with a book
- **Leave a note:** a public corkboard where visitors pin sticky notes (saved to the database)

**The curator's desk** (`/curate`, sign-in required)
- Add a book with a cover upload, edit a book, and delete a book (with a confirmation step)
- Switch between the whole collection and **my books** (only the books you added)
- Filter by mood

**Accounts**
- Sign up and sign in with JWT authentication. Adding, editing and deleting books are protected; browsing is public

## Database (`abw_noted_project`)

| Table | What it holds |
|---|---|
| `books` | the collection (primary table): title, author, year, genre, summary, verdict, cover, moodboard, tarot card, sign, movie, song, recovery days, plus `mood_id` and `user_id` foreign keys |
| `moods` | the three tarot moods for this era (secondary table) |
| `users` | curator accounts with bcrypt-hashed passwords |
| `notes` | corkboard notes |

## Running it locally (MAMP)

1. Start MAMP. MySQL runs on port **8889**.
2. In phpMyAdmin, create a database called `abw_noted_project` and import `api/abw_noted.sql`.
3. Create a database user with all privileges on `abw_noted_project`, and add its details to `api/.env`:

```
DB_HOST=localhost
DB_USER=noted_db_user
DB_PASSWORD=your_password
DB_NAME=abw_noted
DB_PORT=8889
JWT_SECRET=a_long_random_string
```

4. Install and run both apps in two terminals:

```bash
cd api
npm install
npm run dev     # http://localhost:3000

cd web
npm install
npm run dev     # http://localhost:5173
```

**Demo curator login:** `curator@noted.test` / `curator2026`

## API endpoints

| Method | URL | Auth | What it does |
|---|---|---|---|
| GET | `/books` | – | the whole collection (`?mood=1` filters by mood) |
| GET | `/books/:id` | – | one book |
| GET | `/books/my-books` | ✔ | books added by the signed-in curator |
| POST | `/books` | ✔ | add a book (multipart form, `cover_image` file) |
| PUT | `/books/:id` | ✔ | edit a book (new cover optional) |
| DELETE | `/books/:id` | ✔ | delete a book |
| GET | `/moods` | – | the three tarot moods |
| GET | `/notes` | – | corkboard notes |
| POST | `/notes` | – | pin a note |
| POST | `/users` | – | sign up |
| POST | `/users/sign-in` | – | sign in, returns a JWT |
