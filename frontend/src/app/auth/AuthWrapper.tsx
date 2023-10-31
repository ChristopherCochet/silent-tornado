import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import { PropsWithChildren } from "react";

interface Props extends PropsWithChildren {
  pathname: "signup" | "login" | "accept-invite";
}

export default function AuthWrapper(props: Props) {
  const { children, pathname } = props;

  return (
    <Grid container component="main" sx={{ height: "100vh" }}>
      <Grid
        item
        xs={12}
        md={5}
        component={Paper}
        elevation={6}
        square
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {children}
      </Grid>
      <Grid
        item
        xs={false}
        md={7}
        sx={{
          backgroundImage: `url(/images/backgrounds/${pathname}.webp)`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
      />
    </Grid>
  );
}
