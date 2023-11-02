"use client";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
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
      <Grid
        item
        xs={12}
        md={5}
        component={Paper}
        elevation={6}
        square
        sx={(theme) => ({
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          pt: 20,
          [theme.breakpoints.down("md")]: {
            pt: 2,
          },
        })}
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
