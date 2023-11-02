import t from "@/app/auth/translations";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";

const PasswordlessLoginFormSuccess = () => {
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
        {t.login.success.title}
      </Typography>
      <Typography
        sx={{
          width: "80%",
          textAlign: "center",
          mt: 1,
        }}
        variant="subtitle1"
      >
        {t.login.success.description}
      </Typography>
      <Box sx={{ mt: 2 }}>
        <Typography variant="body2" color="text.secondary">
          {t.login.success.noEmailReceived.title}{" "}
          <Link href="/auth/login">{t.login.success.noEmailReceived.link}</Link>
        </Typography>
      </Box>
    </Box>
  );
};

export default PasswordlessLoginFormSuccess;
