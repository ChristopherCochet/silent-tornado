import axios from "axios";
import { GetServerSideProps, InferGetServerSidePropsType } from "next";

export default (
	props: InferGetServerSidePropsType<typeof getServerSideProps>
) => {
	const { data } = props;
	return <div>{JSON.stringify(data)}</div>;
};

const verifyLogin = async (
	verificationToken?: string,
	cookieHeader?: string
) => {
	const response = await axios.get(
		`http://backend:8000/auth/passwordless/verify-login?token=${verificationToken}`,
		{
			withCredentials: true,
			headers: {
				Cookie: cookieHeader,
			},
		}
	);
	return response;
};

export const getServerSideProps: GetServerSideProps = async (context) => {
	const { token } = context.query;

	const { data, headers } = await verifyLogin(
		token as string,
		context.req.headers.cookie
	);
	const authCookie = headers["set-cookie"]!;
	context.res.setHeader("Set-Cookie", authCookie);

	return {
		props: {
			data,
		},
	};
};
