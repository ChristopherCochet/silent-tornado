import { useLogin } from "@/services";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { Alert, LoadingButton } from "@mui/lab";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useForm } from "react-hook-form";

const theme = createTheme();

interface LoginFormFields {
	email: string;
}

export default function LoginForm() {
	const { register, handleSubmit } = useForm<LoginFormFields>();

	const { login, error, isLoading, isSuccess } = useLogin();

	const onSubmit = (data: LoginFormFields) => {
		login({
			email: data.email,
		});
	};

	return (
		<ThemeProvider theme={theme}>
			<Grid container component="main" sx={{ height: "100vh" }}>
				<CssBaseline />
				<Grid
					item
					xs={false}
					sm={4}
					md={7}
					sx={{
						backgroundImage:
							"url(https://source.unsplash.com/random)",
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
						{isSuccess ? (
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
						) : (
							<Alert
								severity="info"
								sx={{ mt: 4, width: "100%" }}
							>
								Welcome to Quizmaster, to login, fill in your
								email and click the signin button. We will send
								a magic link to your email.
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
					</Box>
				</Grid>
			</Grid>
		</ThemeProvider>
	);
}
