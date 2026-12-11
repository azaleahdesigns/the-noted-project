import { useState, useEffect } from "react";
// Routes picks which page to show based on the URL, and useNavigate lets me send people to a page from code (like after signing in)
import { Routes, Route, useNavigate } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";

// the wrapper that sends signed-out visitors away from the curator's desk
import protectRoute from "./protectRoute";

import Home from "./pages/Home";
import Curate from "./pages/Curate";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";

import "./App.css";

// only the curator's desk is protected, because browsing the collection is meant to be public
const ProtectedCurate = protectRoute(Curate);

function App() {
	const navigate = useNavigate();

	// signed-in status lives in App (the parent) so both the Header and the pages can get it as a prop
	const [isAuthenticated, setIsAuthenticated] = useState(false);

	// called by SignIn.jsx after the API sends back a token
	const handleSignIn = () => {
		setIsAuthenticated(true);
		navigate("/curate");
	};

	// removing the token is what actually signs someone out, because every protected request reads it from localStorage
	const handleSignOut = () => {
		localStorage.removeItem("token");
		setIsAuthenticated(false);
		navigate("/");
	};

	// on page load, check for a saved token so refreshing the page doesn't sign the curator out
	useEffect(() => {
		const token = localStorage.getItem("token");
		if (token) {
			setIsAuthenticated(true);
		}
	}, []);

	return (
		<div className="app">
			<Header isAuthenticated={isAuthenticated} handleSignOut={handleSignOut} />
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/curate" element={<ProtectedCurate />} />
				<Route path="/sign-in" element={<SignIn handleSignIn={handleSignIn} />} />
				<Route path="/sign-up" element={<SignUp />} />
			</Routes>
			<Footer />
		</div>
	);
}

export default App;
