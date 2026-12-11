import { TAROT_ART, TAROT_NUMERALS } from "../data/tarot";
import sparkle from "../assets/images/sparkle.svg";

// one card face used everywhere (the mood cards, the quiz result, the book modal and the curator portrait), so they all look the same
// numeral is optional because the mood cards get theirs from the database and the book cards look it up from tarot.js
function TarotCard({ card, numeral, label, size = "" }) {
	const art = TAROT_ART[card];
	const cardNumeral = numeral ?? TAROT_NUMERALS[card] ?? "";

	return (
		<div className={`tarot-card ${size}`}>
			<span className="tarot-card__numeral">{cardNumeral}</span>
			<div className="tarot-card__art">
				{/* until the real illustration exists, a faded sparkle holds the spot */}
				{art ? (
					<img src={art} alt={`${card} tarot card illustration`} />
				) : (
					<img src={sparkle} alt="" className="tarot-card__placeholder" />
				)}
			</div>
			<span className="tarot-card__name">{label ?? card}</span>
		</div>
	);
}

export default TarotCard;
