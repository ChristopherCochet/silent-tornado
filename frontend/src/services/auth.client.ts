"use client";

export const logout = async () => {
	await fetch(
		`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/auth/logout`,
		{
			method: "GET",
			credentials: "include",
		}
	);
};
