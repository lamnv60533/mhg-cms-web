import axios from "axios";

const apiConfig = axios.create({
  baseURL: "http://localhost:3000/api/v1/",
  headers: {
    "tenant-id": "mhg-banhmy",
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
  },
});
export default apiConfig;
