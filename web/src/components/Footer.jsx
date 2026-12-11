import { useState } from "react";
import logo from "../assets/images/noted-logo.svg";

// the marquee text is written once and repeated in the JSX, so the scroll loops without a visible gap
const MARQUEE_TEXT = "• now reading • the looking glass era • side effects may include staring at walls • next era drops in 183 days ";

function Footer() {
	const [email, setEmail] = useState("");
	// the signup is a joke (there is no owl), so this only swaps the form for a message instead of sending anything to the API
	const [owlSent, setOwlSent] = useState(false);

	const handleOwlSubmit = (event) => {
		event.preventDefault();
		setOwlSent(true);
	};

	return (
		<footer className="site-footer">
			<div className="marquee">
				<p className="marquee__track">
					<span>{MARQUEE_TEXT}</span>
					<span>{MARQUEE_TEXT}</span>
				</p>
			</div>

			<div className="footer-content">
				<img src={logo} width={260} height={77} alt="the noted. project" />

				{owlSent ? (
					// role="status" makes screen readers announce the message when it appears
					<p className="owl-message" role="status">
						an owl has been dispatched to {email}. please leave a window open. 🦉
					</p>
				) : (
					<form className="owl-form" onSubmit={handleOwlSubmit}>
						<label htmlFor="owl-email">get notified when the next era drops (we&apos;ll send an owl).</label>
						<div className="owl-form__row">
							<input
								id="owl-email"
								type="email"
								placeholder="your email (or owl address)"
								value={email}
								onChange={(event) => setEmail(event.target.value)}
								required
							/>
							<button type="submit" className="button button--primary">notify me</button>
						</div>
					</form>
				)}

				<p className="footer-credit">
					aleahbw final project for MDIA 4294 · © {new Date().getFullYear()}
				</p>
			</div>
		</footer>
	);
}

export default Footer;
