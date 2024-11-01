import { baseURL } from "@crema/constants/AppConst";
import axios from "axios";

const apiConfig = axios.create({
  baseURL: baseURL,
  headers: {
    "tenant-id": "mhg-banhmy",
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
  },
});

export const setAuthToken = (token?: string, email?: string) => {
  if (token) {
    apiConfig.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    localStorage.setItem("token", token);
    if (email) localStorage.setItem("email", email);
  } else {
    delete apiConfig.defaults.headers.common["Authorization"];
    localStorage.removeItem("token");
    localStorage.removeItem("email");
  }
};

export default apiConfig;
