const express = require('express');
// jsonwebtoken makes the token we hand back after a successful sign in
const jwt = require('jsonwebtoken');
// bcrypt hashes passwords so the real password is never stored
const bcrypt = require('bcrypt');
const { body, validationResult } = require('express-validator');
const db = require('../db');

const usersRouter = express.Router();
const JWT_SECRET = process.env.JWT_SECRET;

// POST /users — create a new curator account
usersRouter.post(
	'/',
	[
		// normalizeEmail() lowercases the email so "Aleah@Test.com" and "aleah@test.com" count as the same account
		body('email').isEmail().withMessage('Please enter a valid email address.').normalizeEmail(),
		body('password').isLength({ min: 8 }).withMessage('Your password needs to be at least 8 characters.'),
	],
	// async so we can await bcrypt.hash()
	async (req, res) => {
		const errors = validationResult(req);
		if (!errors.isEmpty()) {
			return res.status(400).json({ errors: errors.array() });
		}

		const { email, password } = req.body;

		// 10 salt rounds is the standard balance between secure and fast enough
		const hashedPassword = await bcrypt.hash(password, 10);
		const sql = 'INSERT INTO users (email, password) VALUES (?, ?)';

		db.query(sql, [email, hashedPassword], (err, results) => {
			if (err) {
				console.error(err);
				return res.status(500).json({ message: 'The database could not create your account: ' + err });
			}

			res.status(201).json({ message: 'Account created! You can sign in now.', userId: results.insertId });
		});
	}
);

// POST /users/sign-in — check the email and password and send back a JWT
usersRouter.post(
	'/sign-in',
	[
		body('email').isEmail().withMessage('Please enter a valid email address.').normalizeEmail(),
		// without this, an empty password would make bcrypt.compare() throw and crash the server
		body('password').notEmpty().withMessage('Please enter your password.'),
	],
	(req, res) => {
		const errors = validationResult(req);
		if (!errors.isEmpty()) {
			return res.status(400).json({ errors: errors.array() });
		}

		const { email, password } = req.body;
		const sql = 'SELECT * FROM users WHERE email = ?';

		db.query(sql, [email], async (err, results) => {
			if (err) {
				console.error(err);
				return res.status(500).json({ message: 'The database could not sign you in: ' + err });
			}

			// same message for "no account" and "wrong password" so nobody can use this to find out which emails are registered
			if (results.length === 0) {
				return res.status(401).json({ message: 'Invalid email or password.' });
			}

			const user = results[0];
			const passwordMatch = await bcrypt.compare(password, user.password);

			if (!passwordMatch) {
				return res.status(401).json({ message: 'Invalid email or password.' });
			}

			// the token holds the user's id and email and expires after 1 hour, so a forgotten tab doesn't stay signed in forever
			const token = jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET, { expiresIn: '1h' });

			res.json({ message: 'Welcome back to the curator\'s desk!', jwt: token });
		});
	}
);

module.exports = usersRouter;
