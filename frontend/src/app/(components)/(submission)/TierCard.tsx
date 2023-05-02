"use client";
import LexicalReadOnly from "@/app/(components)/(input)/(lexical)/LexicalReadOnly";
import { Quiz } from "@/interfaces/Quiz";
import { Submission } from "@/interfaces/Submission";
import { findTier } from "@/utils/findTier";
import { Card, CardContent, CardHeader } from "@mui/material";

type Props = {
	quiz: Quiz;
	submission: Submission;
};

const TierCard = (props: Props) => {
	const { quiz, submission } = props;

	const value = findTier(quiz, submission?.score || 0);

	return (
		<Card>
			<CardHeader title="Results" />
			<CardContent>
				<LexicalReadOnly value={value} />
			</CardContent>
		</Card>
	);
};

export default TierCard;
