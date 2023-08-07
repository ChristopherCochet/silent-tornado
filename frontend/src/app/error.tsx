"use client"; // Error components must be Client components

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useEffect } from "react";
import t from "./translations";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <Container
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
      }}
      disableGutters
    >
      <Stack spacing={2} alignItems="center">
        <Stack alignItems="center">
          <Typography variant="h4">{t.error.generic.title}</Typography>
          <Typography variant="h6">{t.error.generic.message}</Typography>
        </Stack>
        <Box>
          <Button
            onClick={
              // Attempt to recover by trying to re-render the segment
              () => reset()
            }
          >
            {t.button.tryAgain}
          </Button>
        </Box>
      </Stack>
    </Container>
  );
}
