import { useState, useEffect } from "react";
import AddBookModal from "../components/AddBookModal";
import UpdateBookModal from "../components/UpdateBookModal";
import DeleteBookModal from "../components/DeleteBookModal";

// the curator's desk: the protected page where books get added, edited and deleted
// it can show the whole collection or only "my books" (the books the signed-in curator added)
function Curate() {
	const [books, setBooks] = useState([]);
	const [moods, setMoods] = useState([]);
	// "all" or "mine", so the toggle knows which button is on
	const [view, setView] = useState("all");
	// "" means no mood filter is on
	const [moodFilter, setMoodFilter] = useState("");

	// every book in the collection (public route)
	const getAllBooks = function () {
		fetch("http://localhost:3000/books")
			.then((res) => res.json())
			.then((data) => {
				setBooks(data);
			});
	};

	// only the signed-in curator's books. this route is protected, so the token is attached so the API knows who's asking
	const getMyBooks = function () {
		fetch("http://localhost:3000/books/my-books", {
			headers: {
				Authorization: `Bearer ${localStorage.getItem("token")}`,
			},
		})
			.then((res) => res.json())
			.then((data) => {
				setBooks(data);
			});
	};

	// load all the books and the moods (for the filter) when the page loads
	useEffect(() => {
		getAllBooks();

		fetch("http://localhost:3000/moods")
			.then((res) => res.json())
			.then((data) => {
				setMoods(data);
			});
	}, []);

	// the forms refresh whichever list is showing after a book is added, edited or deleted
	const getBooks = view === "mine" ? getMyBooks : getAllBooks;

	// the FILTER: keep every book when no mood is picked, otherwise only the books with that mood. the select gives a string, so Number() turns it into a number to compare with mood_id
	const filteredBooks = books.filter((book) => moodFilter === "" || book.mood_id === Number(moodFilter));

	return (
		<main className="page desk">
			<header className="desk__header">
				<div>
					<p className="eyebrow">staff only</p>
					<h1 className="pixel section-title">the curator&apos;s desk</h1>
				</div>
				<AddBookModal getBooks={getBooks} />
			</header>

			<div className="desk__controls">
				{/* the all / mine toggle. each button sets the view and loads that list */}
				<div className="toggle" role="group" aria-label="which books to show">
					<button className={view === "all" ? "is-on" : ""} aria-pressed={view === "all"} onClick={() => { setView("all"); getAllBooks(); }}>
						the whole era
					</button>
					<button className={view === "mine" ? "is-on" : ""} aria-pressed={view === "mine"} onClick={() => { setView("mine"); getMyBooks(); }}>
						my books
					</button>
				</div>

				{/* filter by mood, which is stored in the moods (secondary) table */}
				<label className="desk__filter">
					<span>filter by mood</span>
					<select value={moodFilter} onChange={(e) => setMoodFilter(e.target.value)}>
						<option value="">all moods</option>
						{moods.map((mood) => <option key={mood.id} value={mood.id}>{mood.name}</option>)}
					</select>
				</label>
			</div>

			{filteredBooks.length === 0 && <p className="desk__empty">no books here yet. the deck is suspiciously light.</p>}

			<ul className="desk__grid">
				{filteredBooks.map((book) => (
					<li key={book.id} className="desk-card">
						<img src={`http://localhost:3000/images/${book.cover_image}`} alt={`Cover of ${book.title} by ${book.author}`} />
						<div className="desk-card__info">
							<h2 className="desk-card__title">{book.title}</h2>
							<p>{book.author} · {book.year}</p>
							<span className="pill">{book.mood} · {book.mood_card}</span>
						</div>
						<div className="desk-card__actions">
							{/* getBooks refreshes the list after a change, book gives the modal this book's data */}
							<UpdateBookModal getBooks={getBooks} book={book} />
							<DeleteBookModal getBooks={getBooks} book={book} />
						</div>
					</li>
				))}
			</ul>
		</main>
	);
}

export default Curate;
