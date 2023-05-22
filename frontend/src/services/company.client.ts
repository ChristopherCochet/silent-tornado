"use client";

import { Company } from "@/interfaces/Company";

export const updateCompany = async (
	companyId: string,
	data: Partial<Company>
): Promise<Company> => {
	try {
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/company/${companyId}`,
			{
				body: JSON.stringify({
					...data,
				}),
				method: "PUT",
				credentials: "include",
				headers: {
					"Content-Type": "application/json",
				},
			}
		);
		return (await response.json()) as Company;
	} catch (error) {
		console.error(error);
		throw new Error("Error updating company");
	}
};

export const uploadCompanyLogo = async (
	companyId: string,
	formData: FormData
): Promise<Company> => {
	try {
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/company/${companyId}/logo`,
			{
				body: formData,
				method: "POST",
				credentials: "include",
			}
		);
		return (await response.json()) as Company;
	} catch (error) {
		console.error(error);
		throw new Error("Error uploading company logo");
	}
};

export const deleteCompanyLogo = async (
	companyId: string
): Promise<Company> => {
	try {
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/company/${companyId}/logo`,
			{
				method: "DELETE",
				credentials: "include",
			}
		);
		return (await response.json()) as Company;
	} catch (error) {
		console.error(error);
		throw new Error("Error deleting company logo");
	}
};
