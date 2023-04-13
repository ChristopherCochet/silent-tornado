import { cookies } from "next/headers";

export const getMe = async () => {
	const auth_token = cookies().get("auth_token");

	if (!auth_token) return { me: null };

	const response = await fetch(`${process.env.BACKEND_URL_SERVER_SIDE}/me`, {
		credentials: "include",
		headers: {
			Cookie: `${auth_token.name}=${auth_token.value}`,
		},
		next: {
			revalidate: 5 * 60,
		},
	});

	return { me: response.json() };
};
