import { PropsWithChildren } from "react";
import { Navigate } from "react-router-dom";
import { isLoggedIn, useAuth } from "./Auth";
export const ProtectedRoute = ({ children }: PropsWithChildren) => {
  const { user } = useAuth();
  console.log("user", user);

  if (user || isLoggedIn.value) {
    return children;
    // user is not authenticated
  }
  return <Navigate to="/auth" />;
};
