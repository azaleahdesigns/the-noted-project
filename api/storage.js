const multer = require('multer');

// multer saves uploaded book covers to the disk so the database only has to store the file name
const storage = multer.diskStorage({
	// covers go in public/images because that folder is already served by express.static, so React can show them straight away
	destination: (req, file, cb) => {
		cb(null, 'public/images');
	},
	// putting the timestamp first means two covers with the same name never overwrite each other, and spaces become underscores so the URL doesn't break
	filename: (req, file, cb) => {
		cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g, '_'));
	},
});

// the upload middleware that the books routes use
const upload = multer({ storage: storage });

module.exports = upload;
