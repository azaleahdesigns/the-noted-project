import { useState } from "react";
import { Link } from "react-router-dom";

// sign in form for the curator's desk. handleSignIn comes from App.jsx and updates the signed-in state, then goes to the desk
function SignIn({ handleSignIn }) {
	// one state object holds both form fields, rather than a separate useState for each
	const [formInput, setFormInput] = useState({
		email: "",
		password: "",
	});

	// each input's name matches a key in formInput, so one handler works for both
	const handleChange = (e) => {
		const { name, value } = e.target;
		// ...formInput copies the current values, then [name]: value replaces only the field that changed
		setFormInput({ ...formInput, [name]: value });
	};

	const handleSubmit = (e) => {
		// prevent the page from reloading on submit
		e.preventDefault();

		fetch("http://localhost:3000/users/sign-in", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({
				email: formInput.email,
				password: formInput.password,
			}),
		})
			.then((response) => response.json())
			.then((data) => {
				// express-validator sends an errors array if the email format is wrong
				if (data.errors) {
					alert(data.errors[0].msg);
					return;
				}

				// no JWT means the email or password was wrong, the API's message says so
				if (!data.jwt) {
					alert(data.message);
					return;
				}

				// save the token so the add, edit and delete requests can send it
				localStorage.setItem("token", data.jwt);
				handleSignIn();
			});
	};

	return (
		<main className="page page--narrow">
			<form className="auth-card" onSubmit={handleSubmit}>
				<p className="eyebrow">staff only (and by staff, we mean aleah)</p>
				<h1 className="pixel section-title">curator sign in</h1>

				<label htmlFor="email">email</label>
				<input id="email" name="email" type="email" value={formInput.email} onChange={handleChange} required />

				<label htmlFor="password">password</label>
				<input id="password" name="password" type="password" value={formInput.password} onChange={handleChange} required />

				<button type="submit" className="button button--primary">enter the desk</button>
				<p className="auth-card__switch">new curator? <Link to="/sign-up">make an account</Link></p>
			</form>
		</main>
	);
}

export default SignIn;
