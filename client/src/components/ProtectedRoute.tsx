import { Navigate } from "react-router-dom";
import { useAppSelector } from "../app/hooks";
import React from "react";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
