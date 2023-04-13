import axios from "axios";
import { cookies } from "next/headers";

const verifyLogin = async (params) => {
	const cookieHeader = cookies().getAll().toString();

	const response = await axios.get(
		`${process.env.BACKEND_URL_SERVER_SIDE}/auth/passwordless/verify-login?token=${params.token}`,
		{
			withCredentials: true,
			headers: {
				Cookie: cookieHeader,
			},
		}
	);

	return response.data;
};

export default async function VerifyToken({ params }) {
	const data = await verifyLogin(params);

	return <div>{JSON.stringify(data)}</div>;
}
