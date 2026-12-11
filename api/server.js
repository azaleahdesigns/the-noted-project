// server.js
// dotenv goes first so the database login and JWT secret are loaded into process.env before any other file tries to use them
require('dotenv').config();
const express = require('express');
const app = express();
// cors lets the React app (running on a different port) talk to this API
const cors = require('cors');
// importing db here means the connection opens as soon as the server starts, so I see right away in the terminal if MAMP isn't running
const db = require('./db');
const PORT = 3000;

// one router per table keeps each file focused on one job
const booksRouter = require('./routes/books');
const moodsRouter = require('./routes/moods');
const notesRouter = require('./routes/notes');
const usersRouter = require('./routes/users');

// the public folder holds the book covers, so React can load them with http://localhost:3000/images/file-name
app.use(express.static('public'));
// turns JSON request bodies into a normal object on req.body (used by sign in, sign up and the note wall)
app.use(express.json());

// only the Vite dev server is allowed in, and only with the methods and headers the app actually uses
const corsOptions = {
	origin: 'http://localhost:5173',
	methods: 'GET, POST, PUT, DELETE',
	allowedHeaders: 'Content-Type, Authorization',
};
app.use(cors(corsOptions));

// connect each URL to its router
app.use('/books', booksRouter);
app.use('/moods', moodsRouter);
app.use('/notes', notesRouter);
app.use('/users', usersRouter);

// catch-all for any URL that doesn't match a route above. it has to be last because Express checks routes from top to bottom
app.use('/', (req, res) => {
	res.status(404).json({
		message: `Nothing lives at ${req.method} ${req.originalUrl}. The cards are confused. Try /books, /moods or /notes.`,
	});
});

app.listen(PORT, () => {
	console.log(`the noted. api is running at http://localhost:${PORT} 🔮`);
});
