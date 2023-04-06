import axios from "axios";
import { GetServerSideProps, InferGetServerSidePropsType } from "next";

export default function VerifyToken(
	props: InferGetServerSidePropsType<typeof getServerSideProps>
) {
	const { data } = props;
	return <div>{JSON.stringify(data)}</div>;
}

const verifyLogin = async (
	verificationToken?: string,
	cookieHeader?: string
) => {
	// Since we are using server side props, we need to use the backend's domain name here,
	// because the frontend is running in a different container.
	const response = await axios.get(
		`${process.env.BACKEND_URL_SERVER_SIDE}/auth/passwordless/verify-login?token=${verificationToken}`,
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

	const authCookie = headers["set-cookie"] as string[];
	context.res.setHeader("Set-Cookie", authCookie);

	return {
		props: {
			data,
		},
	};
};
