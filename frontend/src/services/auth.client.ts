"use client";

import clientSideFetch from "@/utils/clientSideFetch";

export interface RegisterInput {
  email: string;
  name: string;
  companyName: string;
}

export interface LoginInput {
  email: string;
}

export const login = async (data: LoginInput): Promise<any> => {
  const response = await clientSideFetch({
    url: `/auth/passwordless/request-login?email=${encodeURIComponent(
      data.email
    )}`,
    options: {
      method: "POST",
      withCredentials: true,
    },
  });
  return response.data;
};

export const logout = async (): Promise<any> => {
  const response = await clientSideFetch({
    url: `/auth/logout`,
    options: {
      method: "GET",
      withCredentials: true,
    },
  });
  return response.data;
};

export const register = async (data: RegisterInput): Promise<any> => {
  const response = await clientSideFetch({
    url: `/auth/register`,
    options: {
      method: "POST",
      data: JSON.stringify(data),
    },
  });
  return response.data;
};

export const verifyLogin = async (token: string): Promise<any> => {
  const response = await clientSideFetch({
    url: `/auth/passwordless/verify-login?token=${token}`,
    options: {
      method: "GET",
      withCredentials: true,
    },
  });

  return response.data;
};

export const githubLogin = async (): Promise<{
  url: string;
}> => {
  const response = await clientSideFetch({
    url: "/auth/github/request-login",
    options: {
      method: "GET",
      withCredentials: true,
    },
  });

  return response.data;
};
