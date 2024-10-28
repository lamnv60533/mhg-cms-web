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
export default apiConfig;
