import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, role }) => {
  const token = localStorage.getItem("token");
  const storedRole = localStorage.getItem("role");

  if (!token) return <Navigate to="/" replace />;
  if (role && storedRole !== role) return <Navigate to="/" replace />;

  return children;
};

export default ProtectedRoute;