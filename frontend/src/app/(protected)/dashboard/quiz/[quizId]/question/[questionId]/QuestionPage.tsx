"use client";

import { Question } from "@/interfaces/Question";
import { Quiz } from "@/interfaces/Quiz";

type Props = {
	quiz: Quiz;
	question: Question;
};

const QuestionPage = (props: Props) => {
	const { quiz, question } = props;

	return <div>{question.id}</div>;
};

export default QuestionPage;
