import { Navigate } from "react-router-dom";

// takes a page component and returns a version of it that only shows up when there's a token saved
const protectRoute = (Component) => {
	const ProtectedComponent = (props) => {
		const token = localStorage.getItem("token");

		// no token = not signed in, so go to the sign in page instead of the desk
		if (!token) {
			return <Navigate to="/sign-in" />;
		}

		// signed in, so show the page with whatever props it was given
		return <Component {...props} />;
	};

	return ProtectedComponent;
};

export default protectRoute;
