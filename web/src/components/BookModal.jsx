import { useState, useEffect } from "react";
// createPortal puts the modal at the end of <body>, so it sits above everything else on the page
import { createPortal } from "react-dom";
import TarotCard from "./TarotCard";

// the single-book view. it fetches GET /books/:id itself, so it always shows the full data for one entry
// bookIds is the order of the collection, so the arrow buttons can move to the previous/next book without closing the modal
function BookModal({ bookId, bookIds, setOpenBookId, onClose }) {
	// starts as an empty object because we're expecting one book, not an array
	const [book, setBook] = useState({});

	// where this book sits in the collection, used for the arrows and the "3 / 5" counter
	const position = bookIds.indexOf(bookId);

	// the previous and next ids. at the start or end of the list they wrap around to the other end
	let prevId = bookIds[position - 1];
	if (position === 0) {
		prevId = bookIds[bookIds.length - 1];
	}
	let nextId = bookIds[position + 1];
	if (position === bookIds.length - 1) {
		nextId = bookIds[0];
	}

	// fetch the book. bookId is in the [] at the end, so this runs again every time the arrows change which book is open
	useEffect(() => {
		fetch(`http://localhost:3000/books/${bookId}`)
			.then((res) => res.json())
			.then((data) => {
				setBook(data);
			});
	}, [bookId]);

	// recovery time is out of 10 days, so the meter always has 10 segments and the first few are filled in
	const segments = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

	return createPortal(
		<div className="modal-container modal-container--book">
			<button type="button" className="round-button modal-arrow modal-arrow--prev" onClick={() => setOpenBookId(prevId)}>
				←
			</button>

			<article className="book-modal" role="dialog">
				{/* onClose sets openBookId back to null in Home.jsx, which removes the modal */}
				<button type="button" className="round-button modal-close" onClick={onClose}>
					×
				</button>

				{/* book.title only exists once the fetch has finished, so show a loading line until then */}
				{!book.title && <p className="book-modal__loading">consulting the stars…</p>}

				{book.title && (
					<>
						<div className="book-modal__top">
							<img className="book-modal__cover" src={`http://localhost:3000/images/${book.cover_image}`} alt={`Cover of ${book.title} by ${book.author}`} />

							<div className="book-modal__details">
								<h2 id="book-modal-title" className="pixel book-modal__title">{book.title.toLowerCase()}</h2>
								<div className="book-modal__meta">
									<span className="pill">categorized under: {book.mood_card} · {book.mood}</span>
									<span>{book.author.toLowerCase()} · {book.year}</span>
								</div>

								<section className="breakdown">
									<h3 id="breakdown-title" className="breakdown__title">the breakdown</h3>
									<p className="breakdown__genre">genre: {book.genre}</p>
									<p>{book.summary}</p>
									{book.verdict && <p className="breakdown__verdict">critic&apos;s verdict: {book.verdict}</p>}
								</section>
							</div>
						</div>

						<section className="notes-readout">
							<h3 id="readout-title" className="notes-readout__title">
								aleah&apos;s notes <span>your reading results:</span>
							</h3>
							<div className="notes-readout__body">
								{book.tarot_card && <TarotCard card={book.tarot_card} size="tarot-card--small" />}
								{/* a description list fits label + value pairs like these */}
								<dl className="stat-chips">
									<div className="stat-chip"><dt>tarot</dt><dd>{book.tarot_card || "unread"}</dd></div>
									<div className="stat-chip"><dt>sign</dt><dd>{book.astro_sign || "unknown"}</dd></div>
									<div className="stat-chip"><dt>movie</dt><dd>{book.movie || "tbd"}</dd></div>
									<div className="stat-chip"><dt>song / artist</dt><dd>{book.song || "tbd"}</dd></div>
								</dl>
							</div>

							{/* the moodboard gets the full width so the collage is readable. clicking it opens the full-size image in a new tab */}
							{book.moodboard_image && (
								<figure className="moodboard">
									<a href={`http://localhost:3000/images/${book.moodboard_image}`} target="_blank" rel="noreferrer">
										<img src={`http://localhost:3000/images/${book.moodboard_image}`} alt={`Moodboard for ${book.title}: photos, notes and the colour palette that match the book's mood`} />
									</a>
									<figcaption>the moodboard · click to open full size</figcaption>
								</figure>
							)}

							{book.recovery_days && (
								<div className="recovery">
									<p className="recovery__label">
										<span>recovery time</span>
										<span>{book.recovery_days} days</span>
									</p>
									<div className="recovery__meter" >
										{segments.map((day) => (
											// a segment is filled in if its day number is within the recovery time
											<span key={day} className={day <= book.recovery_days ? "is-filled" : ""}></span>
										))}
									</div>
									<p className="recovery__note">derails productivity for 6–10 days. side effects may include staring at walls.</p>
								</div>
							)}
						</section>
					</>
				)}
			</article>

			<button type="button" className="round-button modal-arrow modal-arrow--next" onClick={() => setOpenBookId(nextId)}
				>
				→
			</button>
		</div>,
		document.body
	);
}

export default BookModal;
