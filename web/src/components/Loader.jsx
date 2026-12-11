import { LOADER_MESSAGES } from "../data/loaderMessages";
import cardGlyph from "../assets/images/card-back-glyph.svg";

// picks one random message each time the loading screen shows. Math.random() gives a number between 0 and 1, so multiplying by the length and rounding down gives a random index
const message = LOADER_MESSAGES[Math.floor(Math.random() * LOADER_MESSAGES.length)];

// the loading screen from the wireframe. Home.jsx shows it until the books have loaded from the API
function Loader() {
	return (
		<div className="loader" role="status">
			<p className="loader__logo">noted.</p>
			{/* three card backs that shuffle with a CSS animation */}
			<div className="loader__deck">
				<div className="card-back loader__card loader__card--1"><img src={cardGlyph} alt="" /></div>
				<div className="card-back loader__card loader__card--2"><img src={cardGlyph} alt="" /></div>
				<div className="card-back loader__card loader__card--3"><img src={cardGlyph} alt="" /></div>
			</div>
			<p className="loader__message">{message}</p>
		</div>
	);
}

export default Loader;
