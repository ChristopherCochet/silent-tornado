import { cookies } from "next/headers";

const useProtectedFetch = (url: string, options?: Partial<RequestInit>) => {
	const auth_token = cookies().get("auth_token") || { name: "", value: "" };

	return fetch(url, {
		...options,
		credentials: "include",
		headers: {
			Cookie: `${auth_token.name}=${auth_token.value}`,
		},
	});
};

export default useProtectedFetch;
