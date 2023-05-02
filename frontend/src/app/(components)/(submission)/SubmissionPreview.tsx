"use client";
import { Quiz } from "@/interfaces/Quiz";
import { Submission } from "@/interfaces/Submission";
import { Card, CardContent, CardHeader, Stack } from "@mui/material";
import QuestionPreview from "./QuestionPreview";
import TierCard from "./TierCard";

type Props = {
	quiz: Quiz;
	submission: Submission;
};

const SubmissionPreview = (props: Props) => {
	const { quiz, submission } = props;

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
			<TierCard quiz={quiz} submission={submission} />
		</Stack>
	);
};

export default SubmissionPreview;
