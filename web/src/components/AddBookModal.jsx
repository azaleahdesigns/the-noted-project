import { useState } from "react";
// createPortal adds the modal to the end of <body> so it sits on top of the page
import { createPortal } from "react-dom";
import AddBookForm from "./AddBookForm";

// getBooks comes from Curate.jsx and is passed through to the form, so the desk refreshes after the new book saves
function AddBookModal({ getBooks }) {
	// true = modal open, false = closed
	const [showModal, setShowModal] = useState(false);

	return (
		<>
			<button className="button button--primary" onClick={() => setShowModal(true)}>
				+ add a book +
			</button>
			{/* only add the form when showModal is true. onClose sets it back to false, which removes the modal */}
			{showModal &&
				createPortal(
					<AddBookForm getBooks={getBooks} onClose={() => setShowModal(false)} />,
					document.body
				)}
		</>
	);
}

export default AddBookModal;
