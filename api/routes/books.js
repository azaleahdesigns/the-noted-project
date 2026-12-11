const express = require('express');
const booksRouter = express.Router();
const db = require('../db');
// multer setup from storage.js, used for the cover image upload
const upload = require('../storage');
// JWT check from auth.js. it's added to each protected route (not to the whole router) because browsing the collection is public, only adding, editing and deleting need a sign in
const authenticateToken = require('../auth');

// GET /books — the whole collection
booksRouter.get('/', (req, res) => {
	// the JOIN swaps the mood_id number for the mood's name and tarot card, so the front end gets readable data
	const sql =
		'SELECT books.*, moods.name AS mood, moods.tarot_card AS mood_card FROM books JOIN moods ON books.mood_id = moods.id ORDER BY books.id';

	db.query(sql, (err, results) => {
		if (err) {
			console.error(err);
			return res.status(500).json({ message: 'The database could not load the collection: ' + err });
		}
		res.json(results);
	});
});

// GET /books/my-books — only the books the signed-in curator added (the user-specific view for Part 2)
// NOTE: this has to sit above GET /:id, otherwise Express would think "my-books" is a book id
booksRouter.get('/my-books', authenticateToken, (req, res) => {
	// userId was put on the request by authenticateToken after it decoded the JWT
	const user_id = req.user.userId;
	const sql =
		'SELECT books.*, moods.name AS mood, moods.tarot_card AS mood_card FROM books JOIN moods ON books.mood_id = moods.id WHERE books.user_id = ? ORDER BY books.id';

	db.query(sql, [user_id], (err, results) => {
		if (err) {
			console.error(err);
			return res.status(500).json({ message: 'The database could not load your books: ' + err });
		}
		res.json(results);
	});
});

// GET /books/:id — one book with everything, for the book modal
booksRouter.get('/:id', (req, res) => {
	const { id } = req.params;
	// the same JOIN as above, but WHERE only returns the book with a matching id
	const sql =
		'SELECT books.*, moods.name AS mood, moods.tarot_card AS mood_card FROM books JOIN moods ON books.mood_id = moods.id WHERE books.id = ?';

	db.query(sql, [id], (err, results) => {
		if (err) {
			console.error(err);
			return res.status(500).json({ message: 'The database could not load this book: ' + err });
		}

		// an empty array means no book has that id, so that's a 404 and not a 500
		if (results.length === 0) {
			return res.status(404).json({ message: `There's no book with the id ${id} in the collection.` });
		}

		// results is always an array, so send just the one book
		res.json(results[0]);
	});
});

// POST /books — add a new book from the curator's desk (protected). upload.single runs multer first so the text fields are in req.body and the file is in req.file
booksRouter.post('/', authenticateToken, upload.single('cover_image'), (req, res) => {
	const { title, author, year, genre, summary, verdict, tarot_card, astro_sign, movie, song, recovery_days, mood_id } = req.body;

	// the required fields have to be filled in, otherwise send a 400 with a message saying so
	if (!title || !author || !year || !genre || !summary || !mood_id) {
		return res.status(400).json({ message: 'Please fill in the title, author, year, genre, summary and mood.' });
	}

	// every book in the collection needs a cover, so a missing file is a 400 too
	if (!req.file) {
		return res.status(400).json({ message: 'Please upload a cover image for this book.' });
	}

	// the file name multer created, this is what gets stored in the database
	const cover_image = req.file.filename;
	// who added it, from the JWT, so "my books" can find it later
	const user_id = req.user.userId;

	const sql =
		'INSERT INTO books (title, author, year, genre, summary, verdict, cover_image, tarot_card, astro_sign, movie, song, recovery_days, mood_id, user_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';

	// the optional fields are sent as null when they're left empty, so the database doesn't fill up with empty strings
	const queryParameters = [
		title, author, year, genre, summary, verdict || null, cover_image, tarot_card || null, astro_sign || null,
		movie || null, song || null, recovery_days || null, mood_id, user_id,
	];

	db.query(sql, queryParameters, (err, results) => {
		if (err) {
			console.error(err);
			return res.status(500).json({ message: 'The database could not add this book: ' + err });
		}

		// 201 = created
		res.status(201).json({ message: `"${title}" was added to the collection!` });
	});
});

// PUT /books/:id — edit a book (protected). the cover is optional here because you might only be fixing a typo
booksRouter.put('/:id', authenticateToken, upload.single('cover_image'), (req, res) => {
	const { id } = req.params;
	const { title, author, year, genre, summary, verdict, tarot_card, astro_sign, movie, song, recovery_days, mood_id } = req.body;

	if (!title || !author || !year || !genre || !summary || !mood_id) {
		return res.status(400).json({ message: 'Please fill in the title, author, year, genre, summary and mood.' });
	}

	// start the SQL query without the cover, it only gets added below if a new one was uploaded
	let sql =
		'UPDATE books SET title = ?, author = ?, year = ?, genre = ?, summary = ?, verdict = ?, tarot_card = ?, astro_sign = ?, movie = ?, song = ?, recovery_days = ?, mood_id = ?';
	const queryParameters = [
		title, author, year, genre, summary, verdict || null, tarot_card || null, astro_sign || null,
		movie || null, song || null, recovery_days || null, mood_id,
	];

	// only change the cover if a new one was uploaded, otherwise the old cover is kept
	if (req.file) {
		sql += ', cover_image = ?';
		queryParameters.push(req.file.filename);
	}

	// LIMIT 1 is a safety net so a mistake can never edit more than one book
	sql += ' WHERE id = ? LIMIT 1';
	queryParameters.push(id);

	db.query(sql, queryParameters, (err, results) => {
		if (err) {
			console.error(err);
			return res.status(500).json({ message: 'The database could not update this book: ' + err });
		}

		// affectedRows is 0 when no book matched the id
		if (results.affectedRows === 0) {
			return res.status(404).json({ message: `There's no book with the id ${id} to update.` });
		}

		res.json({ message: `"${title}" was updated!` });
	});
});

// DELETE /books/:id — remove a book (protected). the "are you sure?" step happens in React before this is ever called
booksRouter.delete('/:id', authenticateToken, (req, res) => {
	const { id } = req.params;
	const sql = 'DELETE FROM books WHERE id = ? LIMIT 1';

	db.query(sql, [id], (err, results) => {
		if (err) {
			console.error(err);
			return res.status(500).json({ message: 'The database could not delete this book: ' + err });
		}

		if (results.affectedRows === 0) {
			return res.status(404).json({ message: `There's no book with the id ${id} to delete.` });
		}

		res.json({ message: `Book ${id} has left the collection. 🕯️` });
	});
});

module.exports = booksRouter;
