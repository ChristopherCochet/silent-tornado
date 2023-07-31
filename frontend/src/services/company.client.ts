"use client";

import { Company } from "@/interfaces/Company";
import clientSideFetch from "@/utils/clientSideFetch";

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
