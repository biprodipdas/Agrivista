import { Navigate, useLocation } from "react-router-dom";

const ProtectedRoute = ({ children, requiredRole }) => {
  const location = useLocation();

  let user = null;
  try {
    const raw = localStorage.getItem("user");
    user = raw ? JSON.parse(raw) : null;
  } catch (error) {
    user = null;
  }

  if (!user || !user.role) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  const currentRole = String(user.role).toLowerCase();
  const expectedRole = requiredRole
    ? String(requiredRole).toLowerCase()
    : null;

  if (expectedRole && currentRole !== expectedRole) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: location,
          message: `Please login as a ${expectedRole} to access this page.`,
        }}
      />
    );
  }

  return children;
};

export default ProtectedRoute;
