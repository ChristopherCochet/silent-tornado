import t from "@/app/auth/translations";
import ChevronLeft from "@mui/icons-material/ChevronLeft";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Link from "next/link";

type Props = {
  error: string;
};

const VerifyLoginError = (props: Props) => {
  const { error } = props;
  return (
    <Grid
      item
      sx={{
        textAlign: "center",
      }}
    >
      <Typography
        variant="h6"
        sx={{
          mb: 2,
        }}
      >
        {error}
      </Typography>

      <Button
        color="error"
        variant="contained"
        startIcon={<ChevronLeft />}
        LinkComponent={Link}
        href={"/auth/login"}
      >
        {t.verifyLogin.backToLogin}
      </Button>
    </Grid>
  );
};

export default VerifyLoginError;
