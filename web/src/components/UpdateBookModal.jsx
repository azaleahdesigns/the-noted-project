import { useState } from "react";
import { createPortal } from "react-dom";
import UpdateBookForm from "./UpdateBookForm";

// the edit button on each book card. book is passed through so the form opens filled in with this book's data
function UpdateBookModal({ getBooks, book }) {
	const [showModal, setShowModal] = useState(false);

	return (
		<>
			<button className="button button--small button--secondary" onClick={() => setShowModal(true)}>
				edit
			</button>
			{showModal &&
				createPortal(
					<UpdateBookForm getBooks={getBooks} book={book} onClose={() => setShowModal(false)} />,
					document.body
				)}
		</>
	);
}

export default UpdateBookModal;
