import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import useInitMasterData from "@crema/hooks/useInit";
import { AuthUserType } from "@crema/types/models/AuthUser";
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import jwtAxios, { setAuthToken } from "./index";

interface JWTAuthContextProps {
  user: AuthUserType | null | undefined;
  isAuthenticated: boolean;
  isLoading: boolean;
}

interface SignUpProps {
  name: string;
  email: string;
  password: string;
}

interface SignInProps {
  email: string;
  password: string;
}

interface JWTAuthActionsProps {
  signUpUser: (data: SignUpProps) => void;
  signInUser: (data: SignInProps) => void;
  logout: () => void;
}

const JWTAuthContext = createContext<JWTAuthContextProps>({
  user: null,
  isAuthenticated: false,
  isLoading: true,
});
const JWTAuthActionsContext = createContext<JWTAuthActionsProps>({
  signUpUser: () => {},
  signInUser: () => {},
  logout: () => {},
});

export const useJWTAuth = () => useContext(JWTAuthContext);

export const useJWTAuthActions = () => useContext(JWTAuthActionsContext);

interface JWTAuthAuthProviderProps {
  children: ReactNode;
}

const JWTAuthAuthProvider: React.FC<JWTAuthAuthProviderProps> = ({
  children,
}) => {
  const [data, setJWTAuthData] = useState<JWTAuthContextProps>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
  });

  const { afterLoginProcess } = useInitMasterData();

  const infoViewActionsContext = useInfoViewActionsContext();

  useEffect(() => {
    const getAuthUser = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setJWTAuthData({
          user: undefined,
          isLoading: false,
          isAuthenticated: false,
        });
        return;
      }
      setAuthToken(token);
      await afterLoginProcess();
      setJWTAuthData({
        user: {
          id: 1,
          uid: "1",
          displayName: "John Doe",
          email: "crema@test.com",
          photoURL: "https://via.placeholder.com/150",
          token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9",
          role: ["admin"],
        },
        isAuthenticated: true,
        isLoading: false,
      });
      //TODO: API CALL HERE
      // jwtAxios
      //   .get("/auth")
      //   .then(({ data }: { data: AuthUserType }) =>
      //     setJWTAuthData({
      //       user: data,
      //       isLoading: false,
      //       isAuthenticated: true,
      //     })
      //   )
      //   .catch(() =>
      //     setJWTAuthData({
      //       user: undefined,
      //       isLoading: false,
      //       isAuthenticated: false,
      //     })
      //   );
    };

    getAuthUser().catch(() => {
      setJWTAuthData({
        user: undefined,
        isLoading: false,
        isAuthenticated: false,
      });
      infoViewActionsContext.fetchError({
        message: "Something went wrong",
      });
    });
  }, []);

  const signInUser = async ({
    email,
    password,
  }: {
    email: string;
    password: string;
  }) => {
    infoViewActionsContext.fetchStart();
    try {
      //TODO: API LOGIN HERER
      // const { data } = await jwtAxios.post("auth", { email, password });
      // localStorage.setItem("token", data.token);
      // setAuthToken(data.token);
      // const res = await jwtAxios.get("/auth");

      // localStorage.setItem("token", data.user.token);
      // setAuthToken(data.user.token);
      console.log("data", data);
      localStorage.setItem("token", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9");
      setAuthToken("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9");
      await afterLoginProcess();
      setJWTAuthData({
        user: {
          id: 1,
          uid: "1",
          displayName: "John Doe",
          email: email,
          photoURL: "https://via.placeholder.com/150",
          token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9",
          role: ["admin"],
        },
        isAuthenticated: true,
        isLoading: false,
      });
      infoViewActionsContext.fetchSuccess();
    } catch (error) {
      setJWTAuthData({
        ...data,
        isAuthenticated: true,
        isLoading: false,
      });
      infoViewActionsContext.fetchError({
        message: "Something went wrong",
      });
    }
  };

  const signUpUser = async ({
    name,
    email,
    password,
  }: {
    name: string;
    email: string;
    password: string;
  }) => {
    infoViewActionsContext.fetchStart();
    try {
      const { data } = await jwtAxios.post("users", { name, email, password });
      localStorage.setItem("token", data.token);
      setAuthToken(data.token);
      const res = await jwtAxios.get("/auth");
      setJWTAuthData({
        user: res.data,
        isAuthenticated: true,
        isLoading: false,
      });
      infoViewActionsContext.fetchSuccess();
    } catch (error) {
      setJWTAuthData({
        ...data,
        isAuthenticated: false,
        isLoading: false,
      });
      infoViewActionsContext.fetchError({
        message: "Something went wrong",
      });
    }
  };

  const logout = async () => {
    localStorage.removeItem("token");
    setAuthToken();
    setJWTAuthData({
      user: null,
      isLoading: false,
      isAuthenticated: false,
    });
  };

  return (
    <JWTAuthContext.Provider
      value={{
        ...data,
      }}
    >
      <JWTAuthActionsContext.Provider
        value={{
          signUpUser,
          signInUser,
          logout,
        }}
      >
        {children}
      </JWTAuthActionsContext.Provider>
    </JWTAuthContext.Provider>
  );
};
export default JWTAuthAuthProvider;
