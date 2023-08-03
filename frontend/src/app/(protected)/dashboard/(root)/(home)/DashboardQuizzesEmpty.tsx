"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import AddQuizButton from "./CreateQuizButton";
import t from "./translations";

const DashboardQuizzesEmpty = () => {
  return (
    <Box
      display="flex"
      alignItems="center"
      justifyContent="center"
      width="100%"
      height={300}
    >
      <Stack spacing={3} alignItems="center" textAlign="center">
        <Typography variant="h5" color="text.secondary">
          {t.quizzesEmpty.message}
        </Typography>
        <AddQuizButton size="large" />
      </Stack>
    </Box>
  );
};

export default DashboardQuizzesEmpty;
