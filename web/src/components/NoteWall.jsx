import { useState, useEffect } from "react";

const COLOURS = ["yellow", "pink", "blue"];

// "leave a note": the public corkboard. GET /notes loads it and POST /notes pins a new one
function NoteWall() {
	const [notes, setNotes] = useState([]);

	// one state object holds all the form fields, with one handler for every input (the same way the sign in form works)
	const [formInput, setFormInput] = useState({
		body: "",
		signature: "",
		colour: "yellow",
	});

	// in its own function so it can run again after a note is pinned, to refresh the board
	const getNotes = function () {
		fetch("http://localhost:3000/notes")
			.then((res) => res.json())
			.then((data) => {
				setNotes(data);
			});
	};

	useEffect(() => {
		getNotes();
	}, []);

	// each input's name matches a key in formInput, so this one handler updates whichever field changed
	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormInput({ ...formInput, [name]: value });
	};

	const handleSubmit = (e) => {
		// prevent the page from reloading on submit
		e.preventDefault();

		// this is just text, no files, so it's sent as JSON instead of FormData
		fetch("http://localhost:3000/notes", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(formInput),
		})
			.then((response) => response.json())
			.then((data) => {
				// show the first express-validator error if the note was rejected (empty or too long)
				if (data.errors) {
					alert(data.errors[0].msg);
					return;
				}
				// empty the form but keep the colour they picked, then reload the board so the new note shows up
				setFormInput({ ...formInput, body: "", signature: "" });
				getNotes();
			});
	};

	return (
		<section id="notes" className="note-wall section">
			<h2 id="notes-title" className="pixel section-title">leave a note</h2>
			<p className="section-intro">pin a book rec, a reaction, or a confession. the corkboard keeps your secrets (and also posts them publicly).</p>

			<ul className="corkboard">
				{notes.map((note) => (
					// each note gets a small tilt worked out from its id (not random), so a note keeps the same tilt every time the page loads
					<li key={note.id} className={`sticky sticky--${note.colour}`} style={{ transform: `rotate(${(note.id * 37) % 9 - 4}deg)` }}>
						<p>{note.body}</p>
						<p className="sticky__sign">— {note.signature}</p>
					</li>
				))}
			</ul>

			<form className="note-form" onSubmit={handleSubmit}>
				<label className="visually-hidden" htmlFor="note-body">your note</label>
				<input
					id="note-body"
					name="body"
					type="text"
					placeholder="your note (140 characters max)…"
					maxLength={140}
					value={formInput.body}
					onChange={handleChange}
					required
				/>
				<label className="visually-hidden" htmlFor="note-signature">name or alias</label>
				<input
					id="note-signature"
					name="signature"
					type="text"
					placeholder="name or alias"
					maxLength={30}
					value={formInput.signature}
					onChange={handleChange}
				/>
				{/* the colour dots are real radio buttons underneath, so they work with the keyboard */}
				<fieldset className="colour-picker">
					<legend className="visually-hidden">note colour</legend>
					{COLOURS.map((colour) => (
						<label key={colour} className={formInput.colour === colour ? `colour-dot colour-dot--${colour} is-picked` : `colour-dot colour-dot--${colour}`}>
							<input type="radio" name="colour" value={colour} checked={formInput.colour === colour} onChange={handleChange} />
							<span className="visually-hidden">{colour}</span>
						</label>
					))}
				</fieldset>
				<button type="submit" className="button button--primary">pin it</button>
			</form>
		</section>
	);
}

export default NoteWall;
