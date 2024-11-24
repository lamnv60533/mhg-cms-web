import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import useInitMasterData from "@crema/hooks/useInit";
import apiConfig, { setAuthToken } from "@crema/services/axios/ApiConfig";
import { AuthUserType } from "@crema/types/models/AuthUser";
import { UserDataType } from "@csm/types/UserApp";
import { string } from "prop-types";
import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState
} from "react";
import { useNavigate } from "react-router-dom";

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

interface ResetPasswordProps {
  newPassword: string;
  oldPassword?: string;
}

interface OTPVerifyProps {
  email: string;
  otp: string;
}

interface JWTAuthActionsProps {
  signUpUser: (data: SignUpProps) => void;
  signInUser: (data: SignInProps) => void;
  logout: () => void;
  updateUserInfo: (userInfo: UserDataType) => void;
  resetPassword: (data: ResetPasswordProps) => void;
  getEmailOTP: (email: string) => void;
  verifyOTP: (verifyOTPInfo: OTPVerifyProps) => void;
}

const JWTAuthContext = createContext<JWTAuthContextProps>({
  user: null,
  isAuthenticated: false,
  isLoading: true
});
const JWTAuthActionsContext = createContext<JWTAuthActionsProps>({
  signUpUser: () => { },
  signInUser: () => { },
  logout: () => { },
  updateUserInfo: () => { },
  resetPassword: () => { },
  getEmailOTP: () => { },
  verifyOTP: () => { }
});

export const useJWTAuth = () => useContext(JWTAuthContext);

export const useJWTAuthActions = () => useContext(JWTAuthActionsContext);

interface JWTAuthAuthProviderProps {
  children: ReactNode;
}
const JWTAuthAuthProvider: React.FC<JWTAuthAuthProviderProps> = ({
  children
}) => {
  const [data, setJWTAuthData] = useState<JWTAuthContextProps>({
    user: null,
    isAuthenticated: false,
    isLoading: true
  });

  const navigate = useNavigate();

  const { afterLoginProcess } = useInitMasterData();

  const infoViewActionsContext = useInfoViewActionsContext();


  const setUserInfo = useCallback(
    (userInfo: UserDataType, accessToken: string) => {
      const listRole = (
        userInfo?.role?.map((role) => role.role_list ?? []) ?? []
      ).flat();
      const listRoleRead: string[] = [];
      const listRoleWrite: string[] = [];
      const listRoleExport: string[] = [];

      listRole.forEach((role) => {
        if (role.permission.read) {
          listRoleRead.push(`${role.path}-read`);
        }
        if (role.permission.write) {
          listRoleWrite.push(`${role.path}-write`);
        }
        if (role.permission.export) {
          listRoleExport.push(`${role.path}-export`);
        }
      });
      const roles = new Set(
        listRoleRead.concat(listRoleWrite).concat(listRoleExport)
      );

      setJWTAuthData({
        user: {
          id: userInfo?.id,
          displayName: userInfo ? `${userInfo.surname} ${userInfo?.name}` : "",
          email: userInfo?.email,
          photoURL: userInfo?.avatar,
          token: accessToken,
          roleData: userInfo?.role,
          userName: userInfo?.user_name,
          role: Array.from(roles)
        },
        isAuthenticated: true,
        isLoading: false
      });
    },
    []
  );

  const setAuthError = useCallback(() => {
    setJWTAuthData({
      user: undefined,
      isAuthenticated: false,
      isLoading: false
    });
  }, []);

  useEffect(() => {
    const getAuthUser = async () => {
      const token = localStorage.getItem("token");
      const email = localStorage.getItem("email");

      if (!token) {
        setJWTAuthData({
          user: undefined,
          isLoading: false,
          isAuthenticated: false
        });
        return;
      }
      setAuthToken(token);
      const { userInfo } = await afterLoginProcess({ email });
      if (!userInfo) {
        setAuthError();
        return;
      }
      setUserInfo(userInfo, token);
    };

    getAuthUser().catch(() => {
      setAuthError();
      infoViewActionsContext.fetchError({
        title: "Lỗi",
        message: "Có lỗi xảy ra trong quá trình xác thực"
      });
    });
  }, []);

  const signInUser = async ({
    email,
    password
  }: {
    email: string;
    password: string;
  }) => {
    infoViewActionsContext.fetchStart();
    try {
      const {
        data: {
          data: { accessToken }
        }
      } = await apiConfig.post("/oauth/login", {
        username: email,
        password
      });

      setAuthToken(accessToken, email);
      const { userInfo } = await afterLoginProcess({ email });

      setUserInfo(userInfo, accessToken);
      infoViewActionsContext.fetchSuccess();
    } catch (error) {
      setJWTAuthData({
        ...data,
        isAuthenticated: false,
        isLoading: false
      });

      if (error.response?.data?.message === "please change your password" && error.response?.data?.statusCode === 400) {
        infoViewActionsContext.fetchError({
          message: "Bạn cần thay đổi mật khẩu do lần đầu tiên đăng nhập"
        })
        localStorage.setItem("email", email);
        navigate("/reset-password", { state: { isFirstLoginResetPassword: true } })
      }
      else {
        infoViewActionsContext.fetchError({
          message: "Đăng nhập thất bại"
        });
      }
    }
  };

  const resetPassword = async ({
    newPassword,
    oldPassword,
  }: ResetPasswordProps) => {
    infoViewActionsContext.fetchStart();
    try {
      const email = localStorage.getItem("email")
      const payload: any = {
        username: email,
        new_password: newPassword,
      };
      const tempToken = localStorage.getItem("token")
      if (tempToken) {
        payload.token = tempToken;
        localStorage.removeItem("token")
      } else {
        payload.old_assword = oldPassword;
      }
      await apiConfig.put("users/password", payload);
      localStorage.removeItem("email")
      infoViewActionsContext.showMessage({ message: "Bạn đã đổi mật khẩu thành công" });
      navigate("/signin");
    }
    catch (error) {
      if (error.response?.data?.message === "The username or password is incorrect" && error.response?.data?.statusCode === 400) {
        infoViewActionsContext.fetchError({
          message: "Mật khẩu không khớp"
        })
      }
      else {
        infoViewActionsContext.fetchError({
          message: "Đã có lỗi xảy ra, vui lòng thử lại sau"
        });
        navigate("/signin");
      }
    }
  }

  const getEmailOTP = async (email: string) => {
    infoViewActionsContext.fetchStart();
    try {
      await apiConfig.post("/users/otp", { search: email });
      infoViewActionsContext.showMessage({ message: "Gửi email thành công" });
      navigate("/verify-email", { state: { email: email } });
    }
    catch (error) {
      infoViewActionsContext.fetchError({
        message: "Đã có lỗi xảy ra, vui lòng thử lại sau"
      });
    }
  }

  const verifyOTP = async ({ email, otp }: OTPVerifyProps) => {
    infoViewActionsContext.fetchStart();
    try {
      const res = await apiConfig.post("/users/verify-otp", { search: email, otp: otp });
      localStorage.setItem("email", email);
      localStorage.setItem("token", res.data.data.resetToken)
      infoViewActionsContext.showMessage({ message: "Xác minh email thành công" });
      navigate("/reset-password")
    }
    catch (error) {
      infoViewActionsContext.fetchError({
        message: "Mã OTP không hợp lệ, vui lòng thử lại."
      });
    }
  }

  const signUpUser = async ({
    name,
    email,
    password
  }: {
    name: string;
    email: string;
    password: string;
  }) => {
    infoViewActionsContext.fetchStart();
    try {
      const { data } = await apiConfig.post("users", { name, email, password });
      localStorage.setItem("token", data.token);
      setAuthToken(data.token);
      const res = await apiConfig.get("/auth");
      setJWTAuthData({
        user: res.data,
        isAuthenticated: true,
        isLoading: false
      });
      infoViewActionsContext.fetchSuccess();
    } catch (error) {
      setJWTAuthData({
        ...data,
        isAuthenticated: false,
        isLoading: false
      });
      infoViewActionsContext.fetchError({
        message: "Something went wrong"
      });
    }
  };

  const logout = async () => {
    infoViewActionsContext.clearInfoView();
    setAuthToken();
    setJWTAuthData({
      user: null,
      isLoading: false,
      isAuthenticated: false
    });
  };

  const updateUserInfo = useCallback(
    async (userInfo: UserDataType) => {
      if (data.user.id !== userInfo.id) return;
      const listRole = (
        userInfo?.role?.map((role) => role.role_list ?? []) ?? []
      ).flat();
      const listRoleRead: string[] = [];
      const listRoleWrite: string[] = [];
      const listRoleExport: string[] = [];

      listRole.forEach((role) => {
        if (role.permission.read) {
          listRoleRead.push(`${role.path}-read`);
        }
        if (role.permission.write) {
          listRoleWrite.push(`${role.path}-write`);
        }
        if (role.permission.export) {
          listRoleExport.push(`${role.path}-export`);
        }
      });
      const roles = new Set(
        listRoleRead.concat(listRoleWrite).concat(listRoleExport)
      );
      setJWTAuthData({
        ...data,
        user: {
          ...data.user,
          id: userInfo?.id,
          displayName: userInfo ? `${userInfo.surname} ${userInfo?.name}` : "",
          email: userInfo?.email,
          photoURL: userInfo?.avatar,
          roleData: userInfo?.role,
          userName: userInfo?.user_name,
          role: Array.from(roles)
        }
      });
    },
    [data.user]
  );

  return (
    <JWTAuthContext.Provider
      value={{
        ...data
      }}
    >
      <JWTAuthActionsContext.Provider
        value={{
          signUpUser,
          signInUser,
          logout,
          updateUserInfo,
          resetPassword,
          getEmailOTP,
          verifyOTP
        }}
      >
        {children}
      </JWTAuthActionsContext.Provider>
    </JWTAuthContext.Provider>
  );
};
export default JWTAuthAuthProvider;
