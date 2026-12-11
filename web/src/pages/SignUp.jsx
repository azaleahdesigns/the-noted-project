import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

// sign up form. it checks the input here first so people get feedback straight away, and the API checks it again with express-validator
function SignUp() {
	// useNavigate lets us send the user to the sign in page from the code after their account is made
	const navigate = useNavigate();

	// one state object holds all three form fields
	const [formInput, setFormInput] = useState({
		email: "",
		password: "",
		confirmPassword: "",
	});

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormInput({ ...formInput, [name]: value });
	};

	const handleSubmit = (e) => {
		// prevent the page from reloading on submit
		e.preventDefault();

		// client-side checks before contacting the server. each one stops the submit with a message if something is wrong
		if (!formInput.email.includes("@") || !formInput.email.includes(".")) {
			alert("Please enter a valid email address.");
			return;
		}
		// the same 8 character rule as the API, so they never disagree
		if (formInput.password.length < 8) {
			alert("Your password needs to be at least 8 characters.");
			return;
		}
		if (formInput.password !== formInput.confirmPassword) {
			alert("Your passwords don't match!");
			return;
		}

		// only the email and password are sent, confirmPassword was just for the check above
		fetch("http://localhost:3000/users", {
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
				// show the first express-validator error if the API rejected it
				if (data.errors) {
					alert(data.errors[0].msg);
					return;
				}
				// the account was made, so send them to sign in with it
				navigate("/sign-in");
			});
	};

	return (
		<main className="page page--narrow">
			{/* noValidate turns off the browser's own popups so the checks in handleSubmit run instead */}
			<form className="auth-card" onSubmit={handleSubmit} noValidate>
				<p className="eyebrow">join the curatorial staff</p>
				<h1 className="pixel section-title">make an account</h1>

				<label htmlFor="signup-email">email</label>
				<input id="signup-email" name="email" type="email" value={formInput.email} onChange={handleChange} />

				<label htmlFor="signup-password">password (8+ characters)</label>
				<input id="signup-password" name="password" type="password" value={formInput.password} onChange={handleChange} />

				{/* name has to match the key in formInput, which is why it's confirmPassword */}
				<label htmlFor="signup-confirm">confirm password</label>
				<input id="signup-confirm" name="confirmPassword" type="password" value={formInput.confirmPassword} onChange={handleChange} />

				<button type="submit" className="button button--primary">create account</button>
				<p className="auth-card__switch">already a curator? <Link to="/sign-in">sign in</Link></p>
			</form>
		</main>
	);
}

export default SignUp;
