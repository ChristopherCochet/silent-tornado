"use client";
import { useQuery } from "@tanstack/react-query";

const verifyLogin = async (params) => {
	const response = await fetch(
		`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/auth/passwordless/verify-login?token=${params.token}`,
		{
			credentials: "include",
			cache: "no-cache",
		}
	);

	return response.json();
};

export default function VerifyToken({ params }) {
	const { data, isLoading, error } = useQuery({
		queryKey: ["verifyLogin", params],
		queryFn: () => verifyLogin(params),
	});

	if (isLoading) return <div>Loading...</div>;

	if (error) return <div>{error.toString()}</div>;

	return <div>{JSON.stringify(data)}</div>;
}
