import axios from "axios";
import { cookies } from "next/headers";

export const getMe = async () => {
	const auth_token = cookies().get("auth_token");

	if (!auth_token) return { me: null };

	const response = await axios.get(
		`${process.env.BACKEND_URL_SERVER_SIDE}/me`,
		{
			withCredentials: true,
			headers: {
				Cookie: `${auth_token.name}=${auth_token.value}`,
			},
		}
	);
	return { me: response.data };
};
