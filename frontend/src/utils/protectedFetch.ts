import { cookies } from "next/headers";

/*
 * This function is used to make a fetch request to the backend.
 * It automatically includes the auth_token cookie in the request.
 */
const protectedFetch = async (url: string, options?: Partial<RequestInit>) => {
	const auth_token = cookies().get("auth_token") || { name: "", value: "" };
	return fetch(url, {
		...options,
		credentials: "include",
		headers: {
			Cookie: `${auth_token.name}=${auth_token.value}`,
		},
	});
};

export default protectedFetch;
