"use client";

import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";

const SignUpFormSuccess = () => {
  return (
    <Box
      sx={{
        my: 8,
        mx: 4,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <Typography component="h1" variant="h5">
        Signup successfull!
      </Typography>
      <Typography
        sx={{
          width: "80%",
          textAlign: "center",
          mt: 1,
        }}
        variant="subtitle1"
      >
        We have sent a magic link to your email! Please check your inbox.
      </Typography>
      <Box sx={{ mt: 2 }}>
        <Typography variant="body2" color="text.secondary">
          Didn&lsquo;t receive an email?{" "}
          <Link href="/auth/login">Back to login!</Link>
        </Typography>
      </Box>
    </Box>
  );
};

export default SignUpFormSuccess;
