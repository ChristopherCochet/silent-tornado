"use client";

import clientSideFetch from "@/utils/clientSideFetch";

export interface PasswordlessRegisterInput {
  email: string;
  name: string;
  companyName: string;
}

export interface EmailPasswordRegisterInput {
  email: string;
  name: string;
  companyName: string;
}

export interface PasswordlessLoginInput {
  email: string;
}

export interface EmailPasswordLoginInput {
  email: string;
  password: string;
}

export const passwordlessLogin = async (
  data: PasswordlessLoginInput
): Promise<any> => {
  const response = await clientSideFetch({
    url: `/auth/passwordless/request-login?email=${encodeURIComponent(
      data.email
    )}`,
    method: "POST",
    withCredentials: true,
  });
  return response.data;
};

export const withEmailPasswordLogin = async (
  data: EmailPasswordLoginInput
): Promise<any> => {
  const response = await clientSideFetch({
    url: `/auth/with-email-password/request-login`,
    method: "POST",
    data: JSON.stringify(data),
    withCredentials: true,
  });
  return response.data;
};

export const withEmailPasswordRegister = async (
  data: EmailPasswordRegisterInput
): Promise<any> => {
  const response = await clientSideFetch({
    url: `/auth/with-email-password/register`,
    method: "POST",
    withCredentials: true,
    data: JSON.stringify(data),
  });
  return response.data;
};

export const passwordlessRegister = async (
  data: PasswordlessRegisterInput
): Promise<any> => {
  const response = await clientSideFetch({
    url: `/auth/passwordless/register`,
    method: "POST",
    data: JSON.stringify(data),
  });
  return response.data;
};

export const passwordlessVerifyLogin = async (token: string): Promise<any> => {
  const response = await clientSideFetch({
    url: `/auth/passwordless/verify-login?token=${token}`,
    method: "GET",
    withCredentials: true,
  });

  return response.data;
};

export const githubLogin = async (): Promise<{
  url: string;
}> => {
  const response = await clientSideFetch({
    url: "/auth/github/request-login",
    method: "GET",
    withCredentials: true,
  });

  return response.data;
};
