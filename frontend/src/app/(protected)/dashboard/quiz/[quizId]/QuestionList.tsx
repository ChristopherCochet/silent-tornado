"use client";

import { Question } from "@/interfaces/Question";
import QuestionCard from "./QuestionCard";

type Props = {
	questions?: Question[];
};

const QuestionList = (props: Props) => {
	const {
		questions = [
			{
				id: "1",
				title: "Question 1",
				choices: [
					{ id: "1", title: "Choice 1", isCorrect: true },
					{ id: "2", title: "Choice 2", isCorrect: false },
					{ id: "3", title: "Choice 3", isCorrect: false },
					{ id: "4", title: "Choice 4", isCorrect: false },
				],
			},
		],
	} = props;

	return (
		<div>
			{questions.map((question) => (
				<QuestionCard key={question.id} question={question} />
			))}
		</div>
	);
};

export default QuestionList;
