import axios, { AxiosRequestConfig, AxiosResponse } from "axios";

const clientSideFetch = async ({
  url,
  options,
}: {
  url: string;
  options?: Partial<AxiosRequestConfig>;
}): Promise<AxiosResponse> => {
  if (!process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE)
    throw new Error(
      "Verify you have all your environment variables set up correctly. "
    );

  return axios(process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE + url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });
};

export default clientSideFetch;
