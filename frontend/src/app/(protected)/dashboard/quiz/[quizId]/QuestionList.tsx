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
				text: "Question 1",
				options: [
					{ id: "1", text: "Choice 1", score: 100 },
					{ id: "2", text: "Choice 2", score: 0 },
					{ id: "3", text: "Choice 3", score: 0 },
					{ id: "4", text: "Choice 4", score: 0 },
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
