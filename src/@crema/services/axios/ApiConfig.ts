import { baseURL } from "@crema/constants/AppConst";
import axios from "axios";

const apiConfig = axios.create({
  baseURL: baseURL,
  headers: {
    "tenant-id": "mhg-banhmy",
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*"
  }
});
export const renewToken = async (rfToken: string) => {
  try {
    const {
      data: {
        data: { accessToken, refreshToken }
      }
    } = await apiConfig.post("/oauth/renew-token", {
      refreshToken: rfToken
    });
    return { accessToken, refreshToken };
  } catch (error) {
    return {};
  }
};

export const setAuthToken = (
  token?: string,
  refreshToken?: string,
  email?: string
) => {
  if (token && refreshToken) {
    apiConfig.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    localStorage.setItem("token", refreshToken);
    if (email) localStorage.setItem("email", email);
  } else {
    delete apiConfig.defaults.headers.common["Authorization"];
    localStorage.removeItem("token");
    localStorage.removeItem("email");
  }
};

export default apiConfig;
