"use client";

import { Company } from "@/interfaces/Company";
import clientSideFetch from "@/utils/clientSideFetch";

export const updateCompany = async (
  data: Partial<Company>
): Promise<Company> => {
  try {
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
  } catch (error) {
    console.error(error);
    throw new Error("Error updating company");
  }
};

export const uploadCompanyLogo = async (
  formData: FormData
): Promise<Company> => {
  try {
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
  } catch (error) {
    console.error(error);
    throw new Error("Error uploading company logo");
  }
};

export const deleteCompanyLogo = async (): Promise<Company> => {
  try {
    const response = await clientSideFetch({
      url: `/company/logo`,
      options: {
        method: "DELETE",
        withCredentials: true,
      },
    });
    return (await response.data) as Company;
  } catch (error) {
    console.error(error);
    throw new Error("Error deleting company logo");
  }
};
