// the "are you sure?" step. deleting can't be undone, so nothing is sent to the API until the curator confirms
function DeleteBookForm({ getBooks, book, onClose }) {

	const handleFormSubmit = (event) => {
		// prevent the page from reloading on submit
		event.preventDefault();

		// the book's id goes in the URL so the API knows which one to delete, and the token proves a curator is signed in
		fetch(`http://localhost:3000/books/${book.id}`, {
			method: "DELETE",
			headers: {
				Authorization: `Bearer ${localStorage.getItem("token")}`,
			},
		})
			.then((response) => response.json())
			.then((data) => {
				// log the API's message to check the delete worked
				console.log(data);
				// refresh the books on the desk, then close the modal
				getBooks();
				onClose();
			});
	};

	return (
		<div className="modal-container">
			<div className="modal modal--small" role="alertdialog">
				<button onClick={onClose} className="round-button modal-close">×</button>
				<h2 id="delete-title" className="pixel modal__title">are you sure? 🔮</h2>
				<p>&quot;{book.title}&quot; will leave the collection forever. the cards cannot un-see this.</p>
				<form onSubmit={handleFormSubmit} className="modal__actions">
					<button type="button" className="button button--secondary" onClick={onClose}>keep it</button>
					<button type="submit" className="button button--danger">yes, delete it 🕯️</button>
				</form>
			</div>
		</div>
	);
}

export default DeleteBookForm;
