import { useContext } from "react";
import { Navigate, Outlet, useLocation } from "react-router";
import { UserContext } from "../context/UserContext";

const ProtectedRoute = () => {
	const { isLoggedIn, loading } = useContext(UserContext);
	const location = useLocation();

	if (loading) {
		return <div className="p-4 text-center">Betöltés...</div>;
	}

	if (isLoggedIn) {
		return <Outlet />;
	}

	return <Navigate to="/login" state={{ from: location }} replace />;
};

export default ProtectedRoute;
