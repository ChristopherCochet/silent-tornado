import { cookies } from "next/headers";
import convertKeysToCamelCase from "./snakeToCamelCase";

const protectedFetch = async (url: string, options?: Partial<RequestInit>) => {
	const auth_token = cookies().get("auth_token") || { name: "", value: "" };

	return fetch(url, {
		...options,
		credentials: "include",
		headers: {
			Cookie: `${auth_token.name}=${auth_token.value}`,
		},
	})
		.then(async (response) => {
			if (response.ok) {
				const obj = await response.json();
				return convertKeysToCamelCase(obj);
			} else {
				throw new Error(`HTTP error! status: ${response.status}`);
			}
		})
		.catch((error) => {
			console.error(error);
			throw error;
		});
};

export default protectedFetch;
