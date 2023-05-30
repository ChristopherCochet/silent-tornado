"use client";

import { Quiz } from "@/interfaces/Quiz";

import LoadingSpinner from "@/app/(components)/LoadingSpinner";
import useSubmission from "@/app/(leads)/do/[slug]/useSubmission";
import QuestionStepper from "./QuestionStepper";
import QuizCompletedCard from "./QuizCompletedCard";

type Props = {
	quiz: Quiz;
};

const DoQuiz = (props: Props) => {
	const { quiz } = props;

	const submission = useSubmission(quiz);

	if (!submission) {
		return <LoadingSpinner />;
	}

	if (submission?.submittedDate) {
		return <QuizCompletedCard quiz={quiz} submission={submission} />;
	}

	return <QuestionStepper quiz={quiz} submission={submission} />;
};

export default DoQuiz;
