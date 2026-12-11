import { Link } from "react-router-dom";
import logo from "../assets/images/noted-logo.svg";

// isAuthenticated and handleSignOut come from App.jsx, so the header always matches the real sign-in state
function Header({ isAuthenticated, handleSignOut }) {
	return (
		<header className="site-header">
			<nav className="nav-pill">
				{/* these are normal <a> links with # because they jump to sections on the home page, not to different React pages */}
				<ul className="nav-links nav-links--left">
					<li><a href="/#collection">the collection</a></li>
					<li><a href="/#quiz">pull a card</a></li>
					<li><a href="/#notes">leave a note</a></li>
				</ul>

				<Link to="/" className="nav-logo">
					<img src={logo} width={220} height={65} alt="the noted. project — home" />
				</Link>

				<ul className="nav-links nav-links--right">
					{/* show the desk link + sign out when signed in, or the sign in link when not */}
					{isAuthenticated ? (
						<>
							<li><Link to="/curate">curator&apos;s desk</Link></li>
							<li>
								<button type="button" className="nav-button" onClick={handleSignOut}>
									sign out
								</button>
							</li>
						</>
					) : (
						<li><Link to="/sign-in" className="nav-button">curator sign in</Link></li>
					)}
				</ul>
			</nav>
		</header>
	);
}

export default Header;
