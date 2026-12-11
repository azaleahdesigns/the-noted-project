function WelcomeNote() {
	return (
		<section className="welcome">
			<article className="welcome__note">
				{/* the tape strips and sticker are decoration*/}
				<span className="washi washi--pink"></span>
				<span className="washi washi--blue"></span>

				<p className="eyebrow">a note from the curator</p>
				<h1 id="welcome-title" className="pixel welcome__title">dear reader,</h1>
				<p>
					welcome to the noted. project: a tiny, highly curated, deeply self-important collection of books.
					every six months a new era drops. five books, three moods, and one tarot reading you didn&apos;t ask for.
				</p>
				<p>
					these are the novels that rearranged my brain (and my schedule). flip the cards, pull your fortune,
					and find your next obsession. proceed with caution: side effects include staring at walls for 6–10 days.
				</p>
				<p className="welcome__sign">xoxo, aleah — curator, oracle, menace</p>

				<span className="sticker">vol. 01<br />winter<br />2026</span>
			</article>

				<a href="#era" className="welcome__cue">↓ scroll to enter the looking glass</a>

		</section>
	);
}

export default WelcomeNote;
