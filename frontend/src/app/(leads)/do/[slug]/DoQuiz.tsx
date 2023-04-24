"use client";

import QuestionCard from "@/app/(protected)/dashboard/quiz/[quizId]/(question)/QuestionCard";
import { useLocalStorage } from "@/hooks/localStorage";
import { Answer } from "@/interfaces/Answer";
import { Quiz } from "@/interfaces/Quiz";
import { Submission } from "@/interfaces/Submission";
import { Stack } from "@mui/material";
import SubmitQuizCard from "./SubmitQuizCard";

type Props = {
	quiz: Quiz;
};

const DoQuiz = (props: Props) => {
	const { quiz } = props;
	const { questions = [] } = quiz;

	const [submission, setSubmission] = useLocalStorage(
		`submission(quiz_slug=${quiz.slug})`,
		{
			answers: [
				...questions.map((question) => {
					return {
						questionId: question.id,
						questionOptionId: question.options[0].id,
					};
				}),
			] as Partial<Answer>[],
		} as Submission
	);

	return (
		<Stack spacing={2}>
			{questions.map((question, index) => {
				return (
					<QuestionCard
						question={question}
						key={`question_${index}`}
						selectedAnswer={
							submission.answers?.find(
								(answer) => answer.questionId === question.id
							)?.questionOptionId
						}
						onChangeAnswer={(questionOptionId: number) => {
							const newAnswers = submission.answers.map(
								(answer: Answer) => {
									if (answer.questionId === question.id) {
										return {
											...answer,
											questionId: question.id,
											questionOptionId,
										};
									}
									return answer;
								}
							);
							setSubmission({
								...submission,
								answers: newAnswers,
							});
						}}
					/>
				);
			})}
			<SubmitQuizCard quiz={quiz} submission={submission} />
		</Stack>
	);
};

export default DoQuiz;
