"use client";

export const login = async (email: string) => {
	return fetch(
		`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/auth/passwordless/request-login?email=${email}`,
		{
			method: "POST",
		}
	);
};

export const logout = async () => {
	return fetch(
		`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/auth/logout`,
		{
			method: "GET",
			credentials: "include",
		}
	);
};
