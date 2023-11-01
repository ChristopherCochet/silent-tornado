import axios from "axios";
import { cookies } from "next/headers";

const serverSideFetch = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

serverSideFetch.interceptors.request.use(
  async (config) => {
    const token = cookies().get("auth_token");
    if (token) {
      config.headers["Cookie"] = `${token.name}=${token.value}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default serverSideFetch;
