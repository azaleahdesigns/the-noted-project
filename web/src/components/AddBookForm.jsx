import { useState, useEffect } from "react";
import { TAROT_CARDS, ASTRO_SIGNS } from "../data/tarot";

function AddBookForm({ getBooks, onClose }) {
	// states to hold the user's input for the new book
	const [title, setTitle] = useState("");
	const [author, setAuthor] = useState("");
	const [year, setYear] = useState("");
	const [genre, setGenre] = useState("");
	const [summary, setSummary] = useState("");
	const [verdict, setVerdict] = useState("");
	const [moodId, setMoodId] = useState("");
	const [tarotCard, setTarotCard] = useState("");
	const [astroSign, setAstroSign] = useState("");
	const [movie, setMovie] = useState("");
	const [song, setSong] = useState("");
	const [recoveryDays, setRecoveryDays] = useState("");
	const [coverImage, setCoverImage] = useState("");

	// all the moods from the moods table, for the mood dropdown
	const [allMoods, setAllMoods] = useState([]);

	// load the moods when the form opens
	useEffect(() => {
		fetch("http://localhost:3000/moods")
			.then((res) => res.json())
			.then((data) => {
				setAllMoods(data);
				// start on the first mood so the state matches what the <select> shows by default
				if (data.length > 0) {
					setMoodId(data[0].id);
				}
			});
	}, []);

	const handleFormSubmit = async (event) => {
		// prevent the page from reloading on submit
		event.preventDefault();

		// FormData (not JSON) because there's an image file in the request, and multer on the API reads this format
		const formData = new FormData();
		formData.append("title", title);
		formData.append("author", author);
		formData.append("year", year);
		formData.append("genre", genre);
		formData.append("summary", summary);
		formData.append("verdict", verdict);
		formData.append("mood_id", moodId);
		formData.append("tarot_card", tarotCard);
		formData.append("astro_sign", astroSign);
		formData.append("movie", movie);
		formData.append("song", song);
		formData.append("recovery_days", recoveryDays);
		formData.append("cover_image", coverImage);

		// POST to the protected route. the token proves a curator is signed in
		const bookResponse = await fetch("http://localhost:3000/books", {
			method: "POST",
			headers: {
				Authorization: `Bearer ${localStorage.getItem("token")}`,
			},
			body: formData,
		});

		const bookResult = await bookResponse.json();

		// if the API said no (missing fields, no cover, or not signed in), show its message and keep the form open
		if (!bookResponse.ok) {
			alert(bookResult.message);
			return;
		}

		// refresh the books on the desk, then close the modal
		getBooks();
		onClose();
	};

	return (
		<section className="modal-container">
			<div className="modal" role="dialog">
				<button className="round-button modal-close" onClick={onClose}>×</button>
				<h2 id="add-book-title" className="pixel modal__title">add a book to the era</h2>

				<form onSubmit={handleFormSubmit} encType="multipart/form-data" className="book-form">
					<div className="book-form__cover">
						<label htmlFor="cover_image">cover image *</label>
						{/* for a file input, we store the file the user picked with e.target.files[0], not e.target.value */}
						<input id="cover_image" name="cover_image" type="file" accept="image/*" onChange={(e) => setCoverImage(e.target.files[0])} required />
					</div>

					<div className="book-form__fields">
						<label htmlFor="title">title *</label>
						<input id="title" name="title" type="text" onChange={(e) => setTitle(e.target.value)} required />

						<label htmlFor="author">author *</label>
						<input id="author" name="author" type="text" onChange={(e) => setAuthor(e.target.value)} required />

						<div className="book-form__row">
							<div>
								<label htmlFor="year">year *</label>
								<input id="year" name="year" type="number" onChange={(e) => setYear(e.target.value)} required />
							</div>
							<div>
								{/* the value of each option is the mood's id, because that's what the books table stores (mood_id is the foreign key) */}
								<label htmlFor="mood_id">mood *</label>
								<select id="mood_id" name="mood_id" value={moodId} onChange={(e) => setMoodId(e.target.value)} required>
									{allMoods.map((mood) => (
										<option key={mood.id} value={mood.id}>{mood.name} ({mood.tarot_card})</option>
									))}
								</select>
							</div>
						</div>

						<label htmlFor="genre">genre *</label>
						<input id="genre" name="genre" type="text" onChange={(e) => setGenre(e.target.value)} required />

						<label htmlFor="summary">my summary *</label>
						<textarea id="summary" name="summary" rows="4" onChange={(e) => setSummary(e.target.value)} required></textarea>

						<label htmlFor="verdict">critic&apos;s verdict</label>
						<input id="verdict" name="verdict" type="text" onChange={(e) => setVerdict(e.target.value)} />

						{/* aleah's notes are optional, so a book can be added before the fun stuff is decided */}
						<fieldset className="book-form__notes">
							<legend>aleah&apos;s notes</legend>
							<div className="book-form__row">
								<div>
									<label htmlFor="tarot_card">tarot card</label>
									<select id="tarot_card" name="tarot_card" value={tarotCard} onChange={(e) => setTarotCard(e.target.value)}>
										<option value="">— pick a card —</option>
										{TAROT_CARDS.map((card) => <option key={card} value={card}>{card}</option>)}
									</select>
								</div>
								<div>
									<label htmlFor="astro_sign">sign</label>
									<select id="astro_sign" name="astro_sign" value={astroSign} onChange={(e) => setAstroSign(e.target.value)}>
										<option value="">— pick a sign —</option>
										{ASTRO_SIGNS.map((sign) => <option key={sign} value={sign}>{sign}</option>)}
									</select>
								</div>
							</div>
							<label htmlFor="movie">movie it reminds me of</label>
							<input id="movie" name="movie" type="text" onChange={(e) => setMovie(e.target.value)} />
							<label htmlFor="song">song / artist</label>
							<input id="song" name="song" type="text" onChange={(e) => setSong(e.target.value)} />
							<label htmlFor="recovery_days">recovery time (days, 1–10)</label>
							<input id="recovery_days" name="recovery_days" type="number" min="1" max="10" onChange={(e) => setRecoveryDays(e.target.value)} />
						</fieldset>

						<button type="submit" className="button button--primary">add to the collection</button>
					</div>
				</form>
			</div>
		</section>
	);
}

export default AddBookForm;
