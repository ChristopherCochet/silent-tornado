"use client";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Link from "@mui/material/Link";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { usePathname } from "next/navigation";
import { PropsWithChildren } from "react";

export default function AuthWrapper(props: PropsWithChildren) {
  const { children } = props;

  let pathname = usePathname();

  // Auth pathnames are of the form /auth/[page]/[params], so we want to
  // extract the [page] part.
  pathname = pathname.split("/")[2] || "";

  return (
    <Grid container component="main" sx={{ height: "100vh" }}>
      <Grid item xs={12} md={5} lg={4} component={Paper} elevation={6} square>
        <Container
          maxWidth="sm"
          sx={(theme) => ({
            pt: 20,
            [theme.breakpoints.down("md")]: {
              pt: 2,
            },
          })}
        >
          {children}
        </Container>
      </Grid>
      <Grid
        item
        xs={false}
        md={7}
        lg={8}
        sx={{
          backgroundImage: `url(/images/backgrounds/${pathname}.webp)`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
        }}
      >
        <Typography
          variant="h1"
          component="div"
          sx={{
            color: "red",
            fontWeight: "bold",
            textAlign: "center",
            padding: 2,
            borderRadius: 2,
          }}
        >
          Warning
        </Typography>
        <Typography
          variant="h2"
          component="div"
          sx={{
            color: "white",
            textAlign: "center",
            padding: 2,
            backgroundColor: "rgba(0, 0, 0, 0.7)",
            borderRadius: 2,
          }}
        >
          Leadspotr is a test platform used for educational purposes offered by{" "}
          <Link
            sx={{
              color: "rgb(0, 211, 150)",
              textDecoration: "none",
              "&:hover": {
                textDecoration: "underline",
              },
            }}
            href="https://www.arjancodes.com/"
            underline="none"
          >
            ArjanCodes
          </Link>{" "}
          The data is regularly deleted and the product is not suitable for real
          usage.
        </Typography>
      </Grid>
    </Grid>
  );
}
