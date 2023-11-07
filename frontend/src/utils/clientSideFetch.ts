import { config } from "@/config";
import axios from "axios";

const clientSideFetch = axios.create({
  baseURL: config.api,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

export default clientSideFetch;
