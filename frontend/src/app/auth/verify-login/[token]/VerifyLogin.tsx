"use client";

import { useNavigation } from "@/hooks";
import CircularProgress from "@mui/material/CircularProgress";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { useEffect, useState } from "react";

type Props = {
	token: string;
};

const verifyLogin = async (token: string) => {
	const response = await fetch(
		`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/auth/passwordless/verify-login?token=${token}`,
		{
			credentials: "include",
			cache: "no-cache",
		}
	);

	return response;
};

const VerifyLogin = (props: Props) => {
	const { token } = props;
	const router = useNavigation();

	const [isLoading, setIsLoading] = useState(true);
	const [isSuccess, setIsSuccess] = useState(false);
	const [error, setError] = useState(null);

	useEffect(() => {
		verifyLogin(token).then((response) => {
			if (response.status === 200) {
				setIsSuccess(true);
			}
			setIsLoading(false);
			setTimeout(() => {
				router.push("/dashboard");
			}, 2000);
		});
	}, [token]);

	return (
		<Container
			maxWidth="xs"
			sx={{
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				paddingTop: 8,
			}}
		>
			<CircularProgress size={48} />
			{isLoading && <Typography variant="h6">Loading...</Typography>}
			{error && (
				<Typography
					variant="h6"
					color="error"
					sx={{
						marginTop: 2,
					}}
				>
					Error: {error}
				</Typography>
			)}
			{isSuccess && (
				<Typography
					variant="h6"
					sx={{
						marginTop: 2,
					}}
				>
					Success! Redirecting to dashboard...
				</Typography>
			)}
		</Container>
	);
};

export default VerifyLogin;
