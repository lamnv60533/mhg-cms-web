import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import useInitMasterData from "@crema/hooks/useInit";
import apiConfig, {
  renewToken,
  setAuthToken
} from "@crema/services/axios/ApiConfig";
import { AuthUserType } from "@crema/types/models/AuthUser";
import { UserDataType } from "@csm/types/UserApp";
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

interface SignInProps {
  email: string;
  password: string;
}

interface ResetPasswordProps {
  username: string;
  newPassword: string;
  oldPassword?: string;
  token?: string;
}

interface OTPVerifyProps {
  username: string;
  otp: string;
}

interface JWTAuthActionsProps {
  signInUser: (data: SignInProps) => void;
  logout: () => void;
  updateUserInfo: (userInfo: UserDataType) => void;
  resetPassword: (data: ResetPasswordProps) => void;
  getResetPasswordOTP: (username: string) => void;
  verifyOTP: (verifyOTPInfo: OTPVerifyProps) => void;
}

const JWTAuthContext = createContext<JWTAuthContextProps>({
  user: null,
  isAuthenticated: false,
  isLoading: true
});
const JWTAuthActionsContext = createContext<JWTAuthActionsProps>({
  signInUser: () => {},
  logout: () => {},
  updateUserInfo: () => {},
  resetPassword: () => {},
  getResetPasswordOTP: () => {},
  verifyOTP: () => {}
});

export const PassJWTAuthActionsContext = {
  data: {
    user: null,
    isAuthenticated: false,
    isLoading: true
  },
  setAuthError: () => {}
};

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

  const setUserInfo = useCallback((userInfo: UserDataType) => {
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
      if (role.permission.delete) {
        listRoleExport.push(`${role.path}-delete`);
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
        roleData: userInfo?.role,
        userName: userInfo?.user_name,
        role: Array.from(roles)
      },
      isAuthenticated: true,
      isLoading: false
    });
  }, []);

  const setAuthError = useCallback(() => {
    setJWTAuthData({
      user: undefined,
      isAuthenticated: false,
      isLoading: false
    });
  }, []);

  useEffect(() => {
    const getAuthUser = async () => {
      const refreshToken = localStorage.getItem("token");
      const email = localStorage.getItem("email");

      if (!refreshToken) {
        setAuthError();
        return;
      }
      const { accessToken, refreshToken: newRefreshToken } =
        await renewToken(refreshToken);
      if (!accessToken) {
        setAuthError();
        return;
      }

      setAuthToken(accessToken, newRefreshToken);
      const { userInfo } = await afterLoginProcess({ email });
      if (!userInfo) {
        infoViewActionsContext.fetchError({
          message: "Đăng nhập thất bại"
        });
        setAuthError();
        return;
      }
      setUserInfo(userInfo);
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
          data: { accessToken, refreshToken }
        }
      } = await apiConfig.post("/oauth/login", {
        username: email,
        password
      });

      setAuthToken(accessToken, refreshToken, email);
      const { userInfo } = await afterLoginProcess({ email });
      if (!userInfo) {
        infoViewActionsContext.fetchError({
          message: "Đăng nhập thất bại"
        });
        setAuthError();
        return;
      }
      setUserInfo(userInfo);
      infoViewActionsContext.fetchSuccess();
    } catch (error) {
      setJWTAuthData({
        ...data,
        isAuthenticated: false,
        isLoading: false
      });

      if (
        error.response?.data?.message === "please change your password" &&
        error.response?.data?.statusCode === 400
      ) {
        infoViewActionsContext.showInfo({
          message: "Bạn cần thay đổi mật khẩu do lần đầu tiên đăng nhập"
        });
        navigate("/reset-password", {
          state: { isFirstLoginResetPassword: true, username: email }
        });
      } else {
        infoViewActionsContext.fetchError({
          message: "Đăng nhập thất bại"
        });
      }
    }
  };

  const resetPassword = async ({
    username,
    newPassword,
    oldPassword,
    token
  }: ResetPasswordProps) => {
    infoViewActionsContext.fetchStart();
    try {
      const payload: any = {
        username: username,
        new_password: newPassword
      };
      if (token) {
        payload.token = token;
      } else {
        payload.old_assword = oldPassword;
      }
      await apiConfig.put("users/password", payload);
      infoViewActionsContext.showMessage({
        message: "Bạn đã đổi mật khẩu thành công"
      });
      navigate("/signin");
    } catch (error) {
      if (
        error.response?.data?.message ===
          "The username or password is incorrect" &&
        error.response?.data?.statusCode === 400
      ) {
        infoViewActionsContext.fetchError({
          message: "Mật khẩu không khớp"
        });
      } else {
        infoViewActionsContext.fetchError({
          message: "Đã có lỗi xảy ra, vui lòng thử lại sau"
        });
        navigate("/signin");
      }
    }
  };

  const getResetPasswordOTP = async (username: string) => {
    infoViewActionsContext.fetchStart();
    try {
      const res = await apiConfig.post("/users/otp", { search: username });
      infoViewActionsContext.showMessage({
        message: "Gửi mã xác nhận thành công"
      });
      navigate("/verify-email", {
        state: { hiddenPhoneNumber: res.data.data.email, username: username }
      });
    } catch (error) {
      infoViewActionsContext.fetchError({
        message: "Đã có lỗi xảy ra, vui lòng thử lại sau"
      });
    }
  };

  const verifyOTP = async ({ username, otp }: OTPVerifyProps) => {
    infoViewActionsContext.fetchStart();
    try {
      const res = await apiConfig.post("/users/verify-otp", {
        search: username,
        otp: otp
      });
      infoViewActionsContext.showMessage({
        message: "Xác minh thành công"
      });
      navigate("/reset-password", {
        state: { username: username, token: res.data.data.resetToken }
      });
    } catch (error) {
      infoViewActionsContext.fetchError({
        message: "Mã OTP không hợp lệ, vui lòng thử lại."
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

  PassJWTAuthActionsContext.data = data;
  PassJWTAuthActionsContext.setAuthError = setAuthError;

  return (
    <JWTAuthContext.Provider
      value={{
        ...data
      }}
    >
      <JWTAuthActionsContext.Provider
        value={{
          signInUser,
          logout,
          updateUserInfo,
          resetPassword,
          getResetPasswordOTP,
          verifyOTP
        }}
      >
        {children}
      </JWTAuthActionsContext.Provider>
    </JWTAuthContext.Provider>
  );
};
export default JWTAuthAuthProvider;
