import { useState, useEffect } from "react";
import Loader from "../components/Loader";
import WelcomeNote from "../components/WelcomeNote";
import EraSection from "../components/EraSection";
import BookDeck from "../components/BookDeck";
import BookModal from "../components/BookModal";
import Quiz from "../components/Quiz";
import Curator from "../components/Curator";
import NoteWall from "../components/NoteWall";

// the public one-page site. Home holds the shared data (moods, books, the mood filter and which book is open) so the sections can talk to each other,
// e.g. flipping a mood card in EraSection filters BookDeck, and the quiz result can open the BookModal
function Home() {
	const [moods, setMoods] = useState([]);
	const [books, setBooks] = useState([]);
	// null means no mood filter is on
	const [activeMoodId, setActiveMoodId] = useState(null);
	// null means the book modal is closed
	const [openBookId, setOpenBookId] = useState(null);
	const [isLoading, setIsLoading] = useState(true);

	// load the moods and the books when the page first loads
	useEffect(() => {
		fetch("http://localhost:3000/moods")
			.then((res) => res.json())
			.then((data) => {
				setMoods(data);
			});

		fetch("http://localhost:3000/books")
			.then((res) => res.json())
			.then((data) => {
				setBooks(data);
				// the books are the main content, so the loader goes away once they've arrived
				setIsLoading(false);
			});
	}, []);

	// the FILTER: if a mood is picked, only keep the books with that mood_id, otherwise show every book
	const deckBooks = books.filter((book) => activeMoodId === null || book.mood_id === activeMoodId);

	// the mood object for the filter that's on, so the deck can say which mood it's showing
	const activeMood = moods.find((mood) => mood.id === activeMoodId);

	// the ids in deck order, so the modal's arrows can move to the previous/next book
	const bookIds = books.map((book) => book.id);

	if (isLoading) {
		return <Loader />;
	}

	return (
		<main>
			<WelcomeNote />
			<EraSection moods={moods} books={books} activeMoodId={activeMoodId} setActiveMoodId={setActiveMoodId} />
			<BookDeck books={deckBooks} activeMood={activeMood} setOpenBookId={setOpenBookId} />
			<Quiz books={books} setOpenBookId={setOpenBookId} />
			<Curator />
			<NoteWall />

			{/* only show the modal when a book is open. closing it sets openBookId back to null */}
			{openBookId && (
				<BookModal bookId={openBookId} bookIds={bookIds} setOpenBookId={setOpenBookId} onClose={() => setOpenBookId(null)} />
			)}
		</main>
	);
}

export default Home;
