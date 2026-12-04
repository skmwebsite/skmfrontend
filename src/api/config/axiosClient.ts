import { BaseUrl } from "@/src/utils/BaseUrl";
import axios from "axios";

const REQUEST_TIMEOUT_MS = 8000;

export const axiosClient = axios.create({
  baseURL: `${BaseUrl}api/`,
  timeout: REQUEST_TIMEOUT_MS,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
    "Accept-Type": "application/json",
    "ngrok-skip-browser-warning": "true",
  },
});

export const authClient = axios.create({
  baseURL: "/api/session/",
  timeout: REQUEST_TIMEOUT_MS,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

authClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && typeof window !== "undefined") {
      window.dispatchEvent(new Event("skm:session-expired"));
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
