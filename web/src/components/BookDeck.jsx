import { useState } from "react";
import cardGlyph from "../assets/images/card-back-glyph.svg";

// the fanned deck of mystery cards = the "all items" view of the collection
// first click reveals the cover, second click opens the book modal with the full breakdown
function BookDeck({ books, activeMood, setOpenBookId }) {
	// the ids of the cards that have been turned over
	const [revealed, setRevealed] = useState([]);

	const handleCardClick = (book) => {
		if (revealed.includes(book.id)) {
			setOpenBookId(book.id);
		} else {
			setRevealed([...revealed, book.id]);
		}
	};

	return (
		<section id="collection" className="deck section">
			<p className="eyebrow">the collection · {books.length} books</p>
			<h2 id="deck-title" className="pixel section-title">pick a card, any card</h2>
			{/* ternary: a different intro line when a mood filter is on */}
			<p className="section-intro">
				{activeMood
					? `showing the ${activeMood.name} books only (${activeMood.tarot_card}). click to reveal one, click again to read the breakdown.`
					: "five books are hiding in this deck. click to reveal one, click again to read the breakdown."}
			</p>

			<ul className="deck__fan">
				{books.map((book, index) => {
					const isRevealed = revealed.includes(book.id);
					// the middle card sits straight and the others tilt outwards. it's worked out from the index so the fan still looks right when the filter leaves fewer cards
					const offset = index - (books.length - 1) / 2;

					return (
						<li key={book.id} className="deck__slot" style={{ transform: `rotate(${offset * 8}deg) translateY(${Math.abs(offset) * 22}px)` }}>
							<button
								type="button"
								className={isRevealed ? "deck-card deck-card--revealed" : "deck-card"}
								onClick={() => handleCardClick(book)}
							>
								{/* the hover callout from the wireframe: "click to reveal" until the card is flipped, then the book title */}
								<span className="callout">{isRevealed ? book.title.toLowerCase() : "click to reveal"}</span>
								<span className="deck-card__inner">
									<span className="deck-card__face deck-card__back card-back">
										<img src={cardGlyph} alt="" />
									</span>
									<span className="deck-card__face deck-card__front">
										<img src={`http://localhost:3000/images/${book.cover_image}`} alt={`Cover of ${book.title} by ${book.author}`} />
									</span>
								</span>
							</button>
						</li>
					);
				})}
			</ul>

			{/* a short summary of each revealed book. it sits under the fan instead of under each card, because labels on tilted cards overlapped each other */}
			{revealed.length > 0 && (
				<ul className="deck__revealed">
					{books.filter((book) => revealed.includes(book.id)).map((book) => (
						<li key={book.id}>
							<button type="button" className="deck__revealed-link" onClick={() => setOpenBookId(book.id)}>
								<strong>{book.title}</strong> {book.author} · {book.year} · {book.mood}
							</button>
						</li>
					))}
				</ul>
			)}
		</section>
	);
}

export default BookDeck;
