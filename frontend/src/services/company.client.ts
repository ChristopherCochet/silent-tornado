"use client";

import { Company } from "@/interfaces/Company";
import clientSideFetch from "@/utils/clientSideFetch";

export interface SendInviteInput {
  email: string;
}

export const updateCompany = async (
  data: Partial<Company>
): Promise<Company> => {
  const response = await clientSideFetch({
    url: `/companies`,
    data: JSON.stringify({
      ...data,
    }),
    method: "PUT",
    withCredentials: true,
  });
  return (await response.data) as Company;
};

export const uploadCompanyLogo = async (
  formData: FormData
): Promise<Company> => {
  const response = await clientSideFetch({
    url: `/companies/logo`,
    data: formData,
    method: "POST",
    withCredentials: true,
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return (await response.data) as Company;
};

export const deleteCompanyLogo = async (): Promise<Company> => {
  const response = await clientSideFetch({
    url: `/companies/logo`,
    method: "DELETE",
    withCredentials: true,
  });
  return (await response.data) as Company;
};

export const inviteUser = async (data: SendInviteInput): Promise<Company> => {
  const response = await clientSideFetch({
    url: `/companies/invite`,
    data: JSON.stringify({
      ...data,
    }),
    method: "POST",
    withCredentials: true,
  });
  return (await response.data) as Company;
};
