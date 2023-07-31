import axios, { AxiosRequestConfig, AxiosResponse } from "axios";
import { cookies } from "next/headers";

const enhancedFetch = async ({
  url,
  options,
  isProtected,
}: {
  url: string;
  options?: Partial<AxiosRequestConfig>;
  isProtected?: boolean;
}): Promise<AxiosResponse> => {
  const auth_token = cookies().get("auth_token") || { name: "", value: "" };

  if (!process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE)
    throw new Error(
      "Verify you have all your environment variables set up correctly. "
    );

  return axios.get(process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE + url, {
    ...options,
    ...(isProtected && {
      withCredentials: true,
      headers: {
        ...options?.headers,
        Cookie: `${auth_token.name}=${auth_token.value}`,
      },
    }),
  });
};

export default enhancedFetch;
