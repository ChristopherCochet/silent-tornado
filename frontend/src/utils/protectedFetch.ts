import { cookies } from "next/headers";

const protectedFetch = async (url: string, options?: Partial<RequestInit>) => {
	const auth_token = cookies().get("auth_token") || { name: "", value: "" };

	try {
		const response = await fetch(url, {
			...options,
			credentials: "include",
			headers: {
				Cookie: `${auth_token.name}=${auth_token.value}`,
			},
		});
		const data = await response.json();
		return data;
	} catch (error) {
		console.error(error);
		return null;
	}
};

export default protectedFetch;
