import axios from "axios";

const clientSideFetch = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

export default clientSideFetch;
