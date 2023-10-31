"use client";

import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import t from "../translations";
type Props = {};

const AcceptInviteFormSuccess = (props: Props) => {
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
        {t.signup.success.title}
      </Typography>
      <Typography
        sx={{
          width: "80%",
          textAlign: "center",
          mt: 1,
        }}
        variant="subtitle1"
      >
        {t.signup.success.description}
      </Typography>
      <Box sx={{ mt: 2 }}>
        <Typography variant="body2" color="text.secondary">
          {t.signup.success.noEmailReceived.title}{" "}
          <Link href="/auth/login">
            {t.signup.success.noEmailReceived.link}
          </Link>
        </Typography>
      </Box>
    </Box>
  );
};

export default AcceptInviteFormSuccess;
