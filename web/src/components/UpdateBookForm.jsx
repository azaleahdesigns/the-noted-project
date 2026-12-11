import { useState, useEffect } from "react";
import { TAROT_CARDS, ASTRO_SIGNS } from "../data/tarot";

function UpdateBookForm({ getBooks, book, onClose }) {
	// the book prop sets the starting values, so the form opens already filled in
	// ?? sets a blank string if the value is null in the database, because React inputs need to start with a defined value
	const [title, setTitle] = useState(book.title ?? "");
	const [author, setAuthor] = useState(book.author ?? "");
	const [year, setYear] = useState(book.year ?? "");
	const [genre, setGenre] = useState(book.genre ?? "");
	const [summary, setSummary] = useState(book.summary ?? "");
	const [verdict, setVerdict] = useState(book.verdict ?? "");
	const [moodId, setMoodId] = useState(book.mood_id ?? "");
	const [tarotCard, setTarotCard] = useState(book.tarot_card ?? "");
	const [astroSign, setAstroSign] = useState(book.astro_sign ?? "");
	const [movie, setMovie] = useState(book.movie ?? "");
	const [song, setSong] = useState(book.song ?? "");
	const [recoveryDays, setRecoveryDays] = useState(book.recovery_days ?? "");
	// starts as null because a file input can't be pre-filled. null means no new cover was picked
	const [coverImage, setCoverImage] = useState(null);

	const [allMoods, setAllMoods] = useState([]);

	// load the moods for the dropdown when the form opens
	useEffect(() => {
		fetch("http://localhost:3000/moods")
			.then((res) => res.json())
			.then((data) => {
				setAllMoods(data);
			});
	}, []);

	const handleFormSubmit = async (event) => {
		// prevent the page from reloading on submit
		event.preventDefault();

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
		// only send a cover if a new one was picked. without one, req.file is empty on the API and the old cover is kept
		if (coverImage) {
			formData.append("cover_image", coverImage);
		}

		// the book's id goes in the URL so the API knows which book to update
		const bookResponse = await fetch(`http://localhost:3000/books/${book.id}`, {
			method: "PUT",
			headers: {
				Authorization: `Bearer ${localStorage.getItem("token")}`,
			},
			body: formData,
		});

		const bookResult = await bookResponse.json();

		if (!bookResponse.ok) {
			alert(bookResult.message);
			return;
		}

		getBooks();
		onClose();
	};

	return (
		<section className="modal-container">
			<div className="modal" role="dialog">
				<button className="round-button modal-close" onClick={onClose}>×</button>
				<h2 id="edit-book-title" className="pixel modal__title">edit {book.title.toLowerCase()}</h2>

				<form onSubmit={handleFormSubmit} encType="multipart/form-data" className="book-form">
					<div className="book-form__cover">
						{/* show the current cover so the curator can see what they'd be replacing */}
						<img src={`http://localhost:3000/images/${book.cover_image}`} alt={`Current cover of ${book.title}`} />
						<label htmlFor="cover_image">replace cover (optional)</label>
						<input id="cover_image" name="cover_image" type="file" accept="image/*" onChange={(e) => setCoverImage(e.target.files[0])} />
					</div>

					<div className="book-form__fields">
						<label htmlFor="title">title *</label>
						<input id="title" name="title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />

						<label htmlFor="author">author *</label>
						<input id="author" name="author" type="text" value={author} onChange={(e) => setAuthor(e.target.value)} required />

						<div className="book-form__row">
							<div>
								<label htmlFor="year">year *</label>
								<input id="year" name="year" type="number" value={year} onChange={(e) => setYear(e.target.value)} required />
							</div>
							<div>
								<label htmlFor="mood_id">mood *</label>
								<select id="mood_id" name="mood_id" value={moodId} onChange={(e) => setMoodId(e.target.value)} required>
									{allMoods.map((mood) => (
										<option key={mood.id} value={mood.id}>{mood.name} ({mood.tarot_card})</option>
									))}
								</select>
							</div>
						</div>

						<label htmlFor="genre">genre *</label>
						<input id="genre" name="genre" type="text" value={genre} onChange={(e) => setGenre(e.target.value)} required />

						<label htmlFor="summary">my summary *</label>
						<textarea id="summary" name="summary" rows="4" value={summary} onChange={(e) => setSummary(e.target.value)} required></textarea>

						<label htmlFor="verdict">critic&apos;s verdict</label>
						<input id="verdict" name="verdict" type="text" value={verdict} onChange={(e) => setVerdict(e.target.value)} />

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
							<input id="movie" name="movie" type="text" value={movie} onChange={(e) => setMovie(e.target.value)} />
							<label htmlFor="song">song / artist</label>
							<input id="song" name="song" type="text" value={song} onChange={(e) => setSong(e.target.value)} />
							<label htmlFor="recovery_days">recovery time (days, 1–10)</label>
							<input id="recovery_days" name="recovery_days" type="number" min="1" max="10" value={recoveryDays} onChange={(e) => setRecoveryDays(e.target.value)} />
						</fieldset>

						<button type="submit" className="button button--primary">save changes</button>
					</div>
				</form>
			</div>
		</section>
	);
}

export default UpdateBookForm;
