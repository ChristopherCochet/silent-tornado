"use client";

import { useNavigation } from "@/hooks/navigation";
import { verifyLogin } from "@/services/auth.client";
import ChevronLeft from "@mui/icons-material/ChevronLeft";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { useEffect, useState } from "react";

type Props = {
	token: string;
};

const VerifyLogin = (props: Props) => {
	const { token } = props;
	const router = useNavigation();

	const [isLoading, setIsLoading] = useState(true);
	const [isSuccess, setIsSuccess] = useState(false);
	const [error, setError] = useState("");

	useEffect(() => {
		verifyLogin(token).then((response) => {
			if (response.status === 200) {
				setIsSuccess(true);
				setTimeout(() => {
					router.push("/dashboard");
				}, 2000);
			} else if (response.status === 401) {
				setIsLoading(false);
				setError("Invalid token! Please try logging in again.");
			} else {
				setIsLoading(false);
				setError("Something went wrong! Please try logging in again.");
			}
		});
	}, [token]);

	return (
		<Box
			sx={{
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				minHeight: "100%",
			}}
		>
			<Paper
				sx={{
					width: 500,
					padding: (theme) => theme.spacing(8, 4, 6),
					marginTop: (theme) => theme.spacing(3),
				}}
				elevation={0}
			>
				<Box display="flex" justifyContent="center">
					<Grid
						container
						direction="column"
						spacing={4}
						alignItems="center"
					>
						{isLoading && (
							<Grid
								item
								sx={{
									textAlign: "center",
								}}
							>
								<Typography
									variant="h6"
									sx={{
										marginBottom: 2,
									}}
								>
									{isSuccess
										? "Success! Redirecting to dashboard..."
										: "Loading..."}
								</Typography>
								<CircularProgress size={48} />
							</Grid>
						)}
						{error && (
							<Grid
								item
								sx={{
									textAlign: "center",
								}}
							>
								<Typography
									variant="h6"
									sx={{
										marginBottom: 2,
									}}
								>
									{error}
								</Typography>
								<Button
									color="error"
									variant="contained"
									startIcon={<ChevronLeft />}
									onClick={() => router.push("/auth/login")}
								>
									Back to login page
								</Button>
							</Grid>
						)}
					</Grid>
				</Box>
			</Paper>
		</Box>
	);
};

export default VerifyLogin;
