"use client";

import { Company } from "@/interfaces/Company";
import performMutation from "@/utils/performMutation";

export const uploadCompanyLogo = async (
	companyId: string,
	formData: FormData
): Promise<any> => {
	return performMutation(
		`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/company/${companyId}/logo`,
		{
			method: "POST",
			body: formData,
			credentials: "include",
			isFileUpload: true,
		}
	);
};

export const deleteCompanyLogo = async (
	companyId: string
): Promise<Company> => {
	return performMutation(
		`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/company/${companyId}/logo`,
		{
			method: "DELETE",
			credentials: "include",
		}
	);
};
