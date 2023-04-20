const verifyLogin = async (params) => {
	const response = await fetch(
		`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/auth/passwordless/verify-login?token=${params.token}`,
		{
			credentials: "include",
			cache: "no-cache",
		}
	);

	return response;
};

export default async function VerifyToken({ params }) {
	const response = await verifyLogin(params);

	const data = await response.json();

	return <div>{JSON.stringify(data)}</div>;
}
