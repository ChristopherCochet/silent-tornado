"use client";

import { Company } from "@/interfaces/Company";

export const updateCompany = async (
	data: Partial<Company>
): Promise<Company> => {
	try {
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/company`,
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
	formData: FormData
): Promise<Company> => {
	try {
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/company/logo`,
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

export const deleteCompanyLogo = async (): Promise<Company> => {
	try {
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/company/logo`,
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
