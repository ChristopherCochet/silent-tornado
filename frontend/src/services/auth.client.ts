"use client";

export interface SignUpInput {
	email: string;
	name: string;
	companyName: string;
}

export const login = async (email: string) => {
	try {
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/auth/passwordless/request-login`,
			{
				method: "POST",
				body: JSON.stringify({ email }),
				headers: {
					"Content-Type": "application/json",
				},
				credentials: "include",
			}
		);
		return response;
	} catch (error) {
		console.error(error);
		throw new Error("Error logging in");
	}
};

export const logout = async () => {
	try {
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/auth/logout`,
			{
				method: "GET",
				credentials: "include",
			}
		);
		return response;
	} catch (error) {
		console.error(error);
		throw new Error("Error logging out");
	}
};

export const signUp = async (data: SignUpInput): Promise<Response> => {
	try {
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/auth/register`,
			{
				method: "POST",
				body: JSON.stringify(data),
				headers: {
					"Content-Type": "application/json",
				},
			}
		);
		return response;
	} catch (error) {
		console.error(error);
		throw new Error("Error signing up");
	}
};

export const verifyLogin = async (token: string): Promise<Response> => {
	try {
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/auth/passwordless/verify-login?token=${token}`,
			{
				credentials: "include",
				cache: "no-cache",
			}
		);

		return response;
	} catch (error) {
		console.error(error);
		throw new Error("Error verifying login");
	}
};
