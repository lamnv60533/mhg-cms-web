import JWTAuthAuthProvider from "@crema/services/auth/jwt-auth/JWTAuthProvider";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

const AppAuthProvider = ({ children }: Props) => {
  return <JWTAuthAuthProvider>{children}</JWTAuthAuthProvider>;
};

export default AppAuthProvider;
