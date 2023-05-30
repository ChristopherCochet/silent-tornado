"use client";

import { LoginInput, login } from "@/services/auth.client";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import LoadingButton from "@mui/lab/LoadingButton";
import Alert from "@mui/material/Alert";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";

export default function LoginForm() {
	const { register, handleSubmit } = useForm<LoginInput>();

	const [isLoading, setIsLoading] = useState(false);
	const [isSuccess, setIsSuccess] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const onSubmit = async (data: LoginInput) => {
		setError(null);
		if (!data) return;

		setIsLoading(true);
		try {
			const response = await login(data);
			if (response.status === 200) {
				setIsSuccess(true);
			} else if (response.status === 404) {
				setError(
					"No account found with this email. Please sign up first!"
				);
			} else {
				setError("Something went wrong, please try again later");
			}
		} catch (error) {
		} finally {
			() => setIsLoading(false);
		}
	};

	return (
		<Grid container component="main" sx={{ height: "100vh" }}>
			<Grid
				item
				xs={false}
				sm={4}
				md={7}
				sx={{
					backgroundImage: "url(/images/backgrounds/login.webp)",
					backgroundRepeat: "no-repeat",
					backgroundColor: (t) =>
						t.palette.mode === "light"
							? t.palette.grey[50]
							: t.palette.grey[900],
					backgroundSize: "cover",
					backgroundPosition: "center",
				}}
			/>
			<Grid
				item
				xs={12}
				sm={8}
				md={5}
				component={Paper}
				elevation={6}
				square
			>
				<Box
					sx={{
						my: 8,
						mx: 4,
						display: "flex",
						flexDirection: "column",
						alignItems: "center",
					}}
				>
					<Avatar sx={{ m: 1, bgcolor: "secondary.main" }}>
						<LockOutlinedIcon />
					</Avatar>
					<Typography component="h1" variant="h5">
						Sign in
					</Typography>
					{!error && isSuccess && (
						<Alert
							severity="success"
							sx={{
								mt: 4,
								width: "100%",
								textAlign: "center",
							}}
						>
							A magic link has been sent to your email!
						</Alert>
					)}
					{!error && !isSuccess && (
						<Alert severity="info" sx={{ mt: 4, width: "100%" }}>
							<Typography fontSize={"15px"}>
								Welcome to Leadspotr! Fill in your email, click{" "}
								<b>SIGN IN</b> and we&lsquo;ll send a magic link
								to your email for login.
							</Typography>
						</Alert>
					)}
					{error && (
						<Alert severity="error" sx={{ mt: 4, width: "100%" }}>
							<Typography fontSize={"15px"}>{error}</Typography>
						</Alert>
					)}
					<Box
						component="form"
						noValidate
						onSubmit={handleSubmit(onSubmit)}
						sx={{ mt: 1 }}
						width="100%"
					>
						<TextField
							margin="normal"
							required
							fullWidth
							id="email"
							label="Email Address"
							autoComplete="email"
							autoFocus
							disabled={isSuccess}
							{...register("email")}
						/>
						<LoadingButton
							type="submit"
							fullWidth
							variant="contained"
							loading={isLoading}
							sx={{ mt: 3, mb: 2 }}
							disabled={isSuccess}
						>
							Sign In
						</LoadingButton>
					</Box>
					<Box>
						<Typography variant="body2" color="text.secondary">
							Don&lsquo;t have an account?{" "}
							<Link href="/auth/signup">Sign Up</Link>
						</Typography>
					</Box>
				</Box>
			</Grid>
		</Grid>
	);
}
