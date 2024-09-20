import { signal } from "@preact/signals-react";
import { useLocalStorage } from "@src/hooks/useLocalStorage";
import { UserInterface } from "@src/interface";
import {
  createContext,
  PropsWithChildren,
  useContext,
  useEffect,
  useMemo,
} from "react";
import { useNavigate } from "react-router-dom";
const AuthContext = createContext<{
  user: UserInterface;
  login?: (data: UserInterface, token?: string) => Promise<void>;
  logout?: () => void;
  isLoggedIn?: boolean;
}>({ user: {} });
export const isLoggedIn = signal<boolean>(false);

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const [user, setUser] = useLocalStorage("user", null);
  const navigate = useNavigate();

  // call this function when you want to authenticate the user
  const login = async (data: UserInterface) => {
    if (data.isRemember) {
      setUser(data);
    }
    isLoggedIn.value = true;
    navigate("/admin");
  };
  useEffect(() => {}, []);
  // call this function to sign out logged in user
  const logout = () => {
    setUser(null);
    isLoggedIn.value = false;
    navigate("/", { replace: true });
  };

  const value = useMemo(
    () => ({
      user,
      login,
      logout,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [user]
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};
