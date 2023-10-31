"use client";

import { Company } from "@/interfaces/Company";
import clientSideFetch from "@/utils/clientSideFetch";

export interface AcceptInviteInput {
  inviteCode: string;
  email: string;
  name: string;
}

export interface SendInviteInput {
  email: string;
}

export const updateCompany = async (
  data: Partial<Company>
): Promise<Company> => {
  const response = await clientSideFetch({
    url: `/company`,
    options: {
      data: JSON.stringify({
        ...data,
      }),
      method: "PUT",
      withCredentials: true,
    },
  });
  return (await response.data) as Company;
};

export const uploadCompanyLogo = async (
  formData: FormData
): Promise<Company> => {
  const response = await clientSideFetch({
    url: `/company/logo`,
    options: {
      data: formData,
      method: "POST",
      withCredentials: true,
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  });
  return (await response.data) as Company;
};

export const deleteCompanyLogo = async (): Promise<Company> => {
  const response = await clientSideFetch({
    url: `/company/logo`,
    options: {
      method: "DELETE",
      withCredentials: true,
    },
  });
  return (await response.data) as Company;
};

export const inviteUser = async (data: SendInviteInput): Promise<Company> => {
  const response = await clientSideFetch({
    url: `/company/invite`,
    options: {
      data: JSON.stringify({
        ...data,
      }),
      method: "POST",
      withCredentials: true,
    },
  });
  return (await response.data) as Company;
};

export const acceptInvite = async (
  data: AcceptInviteInput
): Promise<Company> => {
  const response = await clientSideFetch({
    url: `/auth/accept-invite`,
    options: {
      data: JSON.stringify(data),
      method: "POST",
      withCredentials: true,
    },
  });
  return await response.data;
};
