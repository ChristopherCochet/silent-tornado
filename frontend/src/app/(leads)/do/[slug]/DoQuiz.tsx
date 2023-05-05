"use client";

import { Quiz } from "@/interfaces/Quiz";

import LoadingSpinner from "@/app/(components)/LoadingSpinner";
import useSubmission from "@/hooks/submission";
import QuestionStepper from "./QuestionStepper";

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
		return <div>Quiz already submitted</div>;
	}

	return <QuestionStepper quiz={quiz} submission={submission} />;
};

export default DoQuiz;
