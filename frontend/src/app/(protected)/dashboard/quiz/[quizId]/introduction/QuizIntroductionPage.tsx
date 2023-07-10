"use client";

import { Quiz } from "@/interfaces/Quiz";

type Props = {
	quiz: Quiz;
};

const QuizIntroductionPage = (props: Props) => {
	const { quiz } = props;
	return <div>{quiz.introduction}</div>;
};

export default QuizIntroductionPage;
