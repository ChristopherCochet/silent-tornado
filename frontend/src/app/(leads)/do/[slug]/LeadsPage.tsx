"use client";

import LoadingSpinner from "@/app/(components)/LoadingSpinner";
import { Quiz } from "@/interfaces/Quiz";
import QuestionStepper from "./(stepper)/QuestionStepper";
import QuizCompletedCard from "./(stepper)/QuizCompletedCard";
import useSubmission from "./useSubmission";

interface LeadsPageProps {
	quiz: Quiz;
}

const LeadsPage = (props: LeadsPageProps) => {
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

export default LeadsPage;
