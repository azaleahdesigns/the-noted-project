const jwt = require('jsonwebtoken');

// the secret lives in .env so it never ends up in the code or on GitHub
const JWT_SECRET = process.env.JWT_SECRET;

// middleware that checks the JWT before a protected route runs (only adding, editing and deleting books are protected, so anyone can still browse the collection)
function authenticateToken(req, res, next) {
	const authHeader = req.headers['authorization'];

	// the header looks like "Bearer abc123", so split on the space and take the token part
	const token = authHeader && authHeader.split(' ')[1];

	// no token means nobody is signed in, so 401 Unauthorized
	if (!token) {
		return res.status(401).json({ message: 'You need to sign in to the curator\'s desk to do that.' });
	}

	jwt.verify(token, JWT_SECRET, (err, user) => {
		// a token that was changed or has expired gets 403 Forbidden
		if (err) {
			return res.status(403).json({ message: 'Your session has expired or is invalid. Please sign in again.' });
		}

		// save the decoded user (userId and email) on the request so the route knows who is adding the book
		req.user = user;
		next();
	});
}

module.exports = authenticateToken;
