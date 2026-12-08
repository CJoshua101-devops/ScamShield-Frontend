import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = () => {
  const { user } = useAuth();
  const location = useLocation();

  const token = sessionStorage.getItem("scamshield_token");

  // Check whether the user is authenticated
  if (!user || !token) {
    return (
      <Navigate
        to="/login"
        state={{ from: location }}
        replace
      />
    );
  }

  // Allow authenticated users to access protected pages
  return <Outlet />;
};

export default ProtectedRoute;