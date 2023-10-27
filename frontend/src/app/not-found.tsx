"use client"; // Error components must be Client components

import { useNavigation } from "@/hooks/navigation";
import ChevronLeft from "@mui/icons-material/ChevronLeft";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import t from "./translations";

export const dynamic = "force-dynamic";

export default function NotFound() {
  const router = useNavigation();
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
          <Typography variant="h4">{t.error.notFound.title}</Typography>
          <Typography variant="h6">{t.error.notFound.message}</Typography>
        </Stack>

        <Box>
          <Button
            variant="contained"
            onClick={() => router.push("/dashboard")}
            startIcon={<ChevronLeft />}
            size="large"
          >
            {t.button.backToHome}
          </Button>
        </Box>
      </Stack>
    </Container>
  );
}
