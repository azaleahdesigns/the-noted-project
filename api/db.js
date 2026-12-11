// mysql2 is how Node talks to the MySQL database running in MAMP
const mysql = require('mysql2');

// the login details come from .env so the password isn't sitting in the code
const db = mysql.createConnection({
	host: process.env.DB_HOST,
	user: process.env.DB_USER,
	password: process.env.DB_PASSWORD,
	database: process.env.DB_NAME,
	// MAMP uses 8889 instead of MySQL's usual 3306
	port: process.env.DB_PORT,
});

db.connect((err) => {
	if (err) {
		// the most common cause is MAMP not being started, so the message says to check that first
		console.error('Could not connect to the noted. database (is MAMP running?): ', err);
		return;
	}

	console.log('Connected to the ✨ noted. ✨ database!');
});

// every router file imports this one connection instead of opening its own
module.exports = db;
