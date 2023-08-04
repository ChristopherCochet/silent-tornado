"use client";

import { PageHeading } from "@/app/(components)/PageHeading";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import { QuizTierCard } from "./QuizTierCard";

type Props = {};

export const QuizTiersPage = () => {
  return (
    <Stack spacing={1} alignItems="center">
      <PageHeading title="Tiers" description="Update your tier options here" />
      <Container maxWidth="lg" disableGutters>
        <QuizTierCard />
      </Container>
    </Stack>
  );
};
