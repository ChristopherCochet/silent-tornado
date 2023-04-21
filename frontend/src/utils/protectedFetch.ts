import { cookies } from "next/headers";
import customFetch from "./customFetch";

const protectedFetch = async (url: string, options?: Partial<RequestInit>) => {
	const auth_token = cookies().get("auth_token") || { name: "", value: "" };

	return customFetch(url, {
		...options,
		credentials: "include",
		headers: {
			Cookie: `${auth_token.name}=${auth_token.value}`,
		},
	});
};

export default protectedFetch;
