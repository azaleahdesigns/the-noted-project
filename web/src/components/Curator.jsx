import TarotCard from "./TarotCard";

// the "about the curator" section. static copy, the portrait goes in the curator tarot card once it's illustrated
function Curator() {
	return (
		<section className="curator section">
			<TarotCard card="the curator" size="tarot-card--large" />
			<div className="curator__copy">
				<p className="eyebrow">about the curator</p>
				<h2 id="curator-title" className="pixel section-title">aleah braet-wozak</h2>
				<p>
					an uncritically-unacclaimed, mildly infamous designer and the self-appointed oracle behind azaleahdesigns.
					she reads exclusively for mind-altering, reality-shattering fun, and has never once finished a book and gone
					straight back to work. every six months she consults the stars (and her bookshelf) to curate five books that
					will change your life, or at least ruin your week.
				</p>
				<ul className="curator__creds">
					<li>judges books by their covers, professionally</li>
					<li>reads in the bath against all advice</li>
					<li>has strong opinions about fonts, will share them unprompted</li>
					<li>productivity derailed 6–10 business days per book</li>
				</ul>
				<p className="curator__sign">— a., probably mid-chapter</p>
			</div>
		</section>
	);
}

export default Curator;
