const express = require('express');
const moodsRouter = express.Router();
const db = require('../db');

// GET /moods — the three tarot moods for this era. the home page uses these for the flip cards (which double as the filter), and the curator's desk uses them for the mood dropdown
moodsRouter.get('/', (req, res) => {
	// sort_order keeps them as love, discovery, coming-of-age instead of alphabetical
	const sql = 'SELECT * FROM moods ORDER BY sort_order';

	db.query(sql, (err, results) => {
		if (err) {
			console.error(err);
			return res.status(500).json({ message: 'The database could not load the moods: ' + err });
		}
		res.json(results);
	});
});

module.exports = moodsRouter;
