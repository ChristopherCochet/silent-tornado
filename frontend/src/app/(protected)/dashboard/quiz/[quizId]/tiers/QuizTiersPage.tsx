"use client";

import { PageHeading } from "@/app/(components)/PageHeading";
import { Quiz } from "@/interfaces/Quiz";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import QuizSettingsCard from "../QuizSettingsCard";
import { QuizTierCard } from "./QuizTierCard";

type Props = {
	quiz: Quiz;
};

export const QuizTiersPage = (props: Props) => {
	const { quiz } = props;

	return (
		<Stack spacing={1} alignItems="center">
			<PageHeading
				title="Tiers"
				description="Update your tier options here"
			/>
			<Container maxWidth="lg" disableGutters>
				<QuizSettingsCard quiz={quiz} />
				<QuizTierCard quiz={quiz} />
			</Container>
		</Stack>
	);
};
