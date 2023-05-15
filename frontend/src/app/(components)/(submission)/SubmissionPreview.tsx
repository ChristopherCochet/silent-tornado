"use client";
import { Quiz } from "@/interfaces/Quiz";
import { Submission } from "@/interfaces/Submission";
import { findTier } from "@/utils/findTier";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Stack from "@mui/material/Stack";

import QuestionPreview from "./QuestionPreview";
import TierCard from "./TierCard";

type Props = {
	quiz: Quiz;
	submission: Submission;
};

const SubmissionPreview = (props: Props) => {
	const { quiz, submission } = props;
	const tierExists = !!findTier(quiz, submission?.score || 0);

	return (
		<Stack spacing={2}>
			{submission?.answers?.map((answer, index) => (
				<Card key={answer.id}>
					<CardHeader title={`Question ${index + 1}`} />
					<CardContent>
						<QuestionPreview
							question={
								(quiz?.questions || []).find(
									(question) =>
										question?.id === answer?.questionId
								)!
							}
							submission={submission}
							readOnly
						/>
					</CardContent>
				</Card>
			))}
			{submission?.submittedDate && tierExists && (
				<TierCard quiz={quiz} submission={submission} />
			)}
		</Stack>
	);
};

export default SubmissionPreview;
