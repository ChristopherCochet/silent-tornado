"use client";

import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import performMutation from "@/utils/performMutation";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import LoadingButton from "@mui/lab/LoadingButton";
import Alert from "@mui/material/Alert";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";

interface LoginFormFields {
	email: string;
	name: string;
	companyName: string;
}

export default function SignupForm() {
	const { control, handleSubmit } = useForm<LoginFormFields>();

	const [isLoading, setIsLoading] = useState(false);
	const [isSuccess, setIsSuccess] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const onSubmit = async (data: LoginFormFields) => {
		setIsLoading(true);

		await performMutation(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/auth/register`,
			{
				method: "POST",
				data,
				headers: {
					"Content-Type": "application/json",
				},
			}
		)
			.then((response: Response) => {
				if (response.status === 404) {
					setError("User not found");
				} else if (response.status === 500) {
					setError("Something went wrong");
				} else {
					setIsSuccess(true);
				}
			})
			.finally(() => setIsLoading(false));
	};

	return (
		<Grid container component="main" sx={{ height: "100vh" }}>
			<Grid
				item
				xs={false}
				sm={4}
				md={7}
				sx={{
					backgroundImage: "url(https://source.unsplash.com/random)",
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
						Sign up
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
							You have been succesfully registered and a magic
							link has been sent to your email!
						</Alert>
					)}
					{!error && !isSuccess && (
						<Alert severity="info" sx={{ mt: 4, width: "100%" }}>
							Welcome to Leadspotr, to signup, fill in your
							details and click the signin button. We will send a
							magic link to your email to login.
						</Alert>
					)}
					{error && (
						<Alert severity="error" sx={{ mt: 4, width: "100%" }}>
							{error}
						</Alert>
					)}
					<Box
						component="form"
						noValidate
						onSubmit={handleSubmit(onSubmit)}
						sx={{ mt: 2 }}
						width="100%"
					>
						<Stack spacing={2}>
							<TextFieldController
								control={control}
								name="email"
								required
								fullWidth
								id="email"
								label="Email Address"
								autoComplete="email"
								autoFocus
								disabled={isSuccess}
							/>
							<TextFieldController
								control={control}
								name="name"
								required
								fullWidth
								id="name"
								label="Full name"
								autoFocus
								disabled={isSuccess}
							/>
							<TextFieldController
								control={control}
								name="companyName"
								required
								fullWidth
								id="companyName"
								label="Company Name"
								autoFocus
								disabled={isSuccess}
							/>
						</Stack>

						<LoadingButton
							type="submit"
							fullWidth
							variant="contained"
							loading={isLoading}
							sx={{ mt: 3, mb: 2 }}
							disabled={isSuccess}
						>
							Sign Up
						</LoadingButton>
					</Box>
					<Box>
						<Typography variant="body2" color="text.secondary">
							Already have an account?{" "}
							<Link href="/auth/login">Sign in</Link>
						</Typography>
					</Box>
				</Box>
			</Grid>
		</Grid>
	);
}
