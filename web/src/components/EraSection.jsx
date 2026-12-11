import { useState } from "react";
import TarotCard from "./TarotCard";
import starburst from "../assets/images/starburst.svg";
import cardGlyph from "../assets/images/card-back-glyph.svg";

// the "looking glass era" panel. the three mood cards are the FILTER for the collection: flipping one shows only that mood's books in the deck below
// moods come from GET /moods (the secondary table), books is used to list which books live in each mood
function EraSection({ moods, activeMoodId, setActiveMoodId }) {
	// the ids of the cards that have been flipped face up. it's an array because more than one card can be face up at once
	const [flipped, setFlipped] = useState([]);

	const handleCardClick = (moodId) => {
		// the first click flips the card. ...flipped copies the array and adds this id on the end
		if (!flipped.includes(moodId)) {
			setFlipped([...flipped, moodId]);
		}

		// clicking the mood that's already filtering turns the filter off, clicking any other mood turns it on
		if (activeMoodId === moodId) {
			setActiveMoodId(null);
		} else {
			setActiveMoodId(moodId);
		}
	};

	return (
		<section id="era" className="era section">
			<div className="era__panel">
				<p className="eyebrow">the current collection · a new era every 6 months</p>
				<div className="era__title-wrap">
					<img src={starburst} alt="" className="era__starburst"/>
					<h2 id="era-title" className="pixel era__title">the looking glass era</h2>
				</div>
				<p className="era__tagline">five girls stare into the mirror. the mirror stares back. nobody is okay.</p>
				<p className="era__hint">this era&apos;s three moods are hiding in the cards. flip one to read your fortune (and filter the deck).</p>

				<ul className="era__moods">
					{moods.map((mood, index) => {
						const isFlipped = flipped.includes(mood.id);
						const isActive = activeMoodId === mood.id;
				
						return (
							<li key={mood.id} className={isActive ? "mood mood--active" : "mood"}>
								
								<button
									type="button"
									className={isFlipped ? "flip-card flip-card--flipped" : "flip-card"}
									onClick={() => handleCardClick(mood.id)}
									
								>
									<span className="flip-card__inner">
										<span className="flip-card__face flip-card__back card-back">
											<img src={cardGlyph} alt="" />
											<span className="card-back__hint">tap to flip</span>
										</span>
										<span className="flip-card__face flip-card__front">
											<TarotCard card={mood.tarot_card} numeral={mood.tarot_numeral} />
										</span>
									</span>
								</button>

								<div className="mood__caption">
									<span className={isActive ? "pill pill--pink" : "pill"}>0{index + 1} · {mood.name}</span>
									<h3 className="pixel mood__card-name">{mood.tarot_card}</h3>
									<p>{mood.description}</p>
								</div>
							</li>
						);
					})}
				</ul>

				{/* only show the reset button when a filter is actually on */}
				{activeMoodId && (
					<button type="button" className="button button--secondary" onClick={() => setActiveMoodId(null)}>
						show the whole deck again
					</button>
				)}
			</div>
		</section>
	);
}

export default EraSection;
