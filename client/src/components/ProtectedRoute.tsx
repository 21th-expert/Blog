import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../app/hooks";

const ProtectedRoute = () => {
  const { token } = useAppSelector((state) => state.auth);

  // ❌ Not logged in → redirect
  if (!token) {
    return <Navigate to="/login" replace state={{ from: "protected" }} />;
  }

  // ✅ Logged in → allow access
  return <Outlet />;
};

export default ProtectedRoute;
