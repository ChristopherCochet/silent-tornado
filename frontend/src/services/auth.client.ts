"use client";

import clientSideFetch from "@/utils/clientSideFetch";
import { AxiosResponse } from "axios";

export interface SignUpInput {
  email: string;
  name: string;
  companyName: string;
}

export interface LoginInput {
  email: string;
}

export const login = async (data: LoginInput) => {
  try {
    const response = await clientSideFetch({
      url: `/auth/passwordless/request-login?email=${encodeURIComponent(
        data.email
      )}`,
      options: {
        method: "POST",
        withCredentials: true,
      },
    });
    return response;
  } catch (error) {
    console.error(error);
    throw new Error("Error logging in");
  }
};

export const logout = async (): Promise<AxiosResponse> => {
  try {
    const response = await clientSideFetch({
      url: `/auth/logout`,
      options: {
        method: "GET",
        withCredentials: true,
      },
    });
    return response;
  } catch (error) {
    console.error(error);
    throw new Error("Error logging out");
  }
};

export const signUp = async (data: SignUpInput): Promise<AxiosResponse> => {
  try {
    const response = await clientSideFetch({
      url: `/auth/register`,
      options: {
        method: "POST",
        data: JSON.stringify(data),
      },
    });
    return response;
  } catch (error) {
    console.error(error);
    throw new Error("Error signing up");
  }
};

export const verifyLogin = async (token: string): Promise<AxiosResponse> => {
  try {
    const response = await clientSideFetch({
      url: `/auth/passwordless/verify-login?token=${token}`,
      options: {
        method: "GET",
        withCredentials: true,
      },
    });

    return response;
  } catch (error) {
    console.error(error);
    throw new Error("Error verifying login");
  }
};
