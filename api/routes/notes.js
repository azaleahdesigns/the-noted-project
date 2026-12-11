const express = require('express');
const notesRouter = express.Router();
const { body, validationResult } = require('express-validator');
const db = require('../db');

// GET /notes — everything pinned to the corkboard, newest first so new notes show up at the front
notesRouter.get('/', (req, res) => {
	const sql = 'SELECT * FROM notes ORDER BY created_at DESC, id DESC';

	db.query(sql, (err, results) => {
		if (err) {
			console.error(err);
			return res.status(500).json({ message: 'The database could not load the corkboard: ' + err });
		}
		res.json(results);
	});
});

// POST /notes — pin a new note. this stays public on purpose (anyone visiting can leave a note), so the note is checked before it's saved
notesRouter.post(
	'/',
	[
		// trim() removes extra spaces, then the note can't be empty or longer than 140 characters
		body('body').trim().notEmpty().withMessage('Your note is empty!').isLength({ max: 140 }).withMessage('Notes can be 140 characters max.'),
		body('signature').trim().isLength({ max: 30 }).withMessage('Names can be 30 characters max.'),
	],
	(req, res) => {
		const errors = validationResult(req);
		if (!errors.isEmpty()) {
			return res.status(400).json({ errors: errors.array() });
		}

		const { body: noteBody, signature, colour } = req.body;
		const sql = 'INSERT INTO notes (body, signature, colour) VALUES (?, ?, ?)';

		// no name = anon, no colour = yellow (the classic sticky note)
		db.query(sql, [noteBody, signature || 'anon', colour || 'yellow'], (err, results) => {
			if (err) {
				console.error(err);
				return res.status(500).json({ message: 'The database could not pin your note: ' + err });
			}
			res.status(201).json({ message: 'Your note is pinned! 📌' });
		});
	}
);

module.exports = notesRouter;
