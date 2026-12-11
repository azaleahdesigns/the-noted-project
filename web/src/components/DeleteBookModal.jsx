import { useState } from "react";
import { createPortal } from "react-dom";
import DeleteBookForm from "./DeleteBookForm";

// the delete button on each book card. it only opens the confirmation, the actual delete happens in DeleteBookForm
function DeleteBookModal({ getBooks, book }) {
	const [showModal, setShowModal] = useState(false);

	return (
		<>
			<button className="button button--small button--danger" onClick={() => setShowModal(true)}>
				delete
			</button>
			{showModal &&
				createPortal(
					<DeleteBookForm getBooks={getBooks} book={book} onClose={() => setShowModal(false)} />,
					document.body
				)}
		</>
	);
}

export default DeleteBookModal;
