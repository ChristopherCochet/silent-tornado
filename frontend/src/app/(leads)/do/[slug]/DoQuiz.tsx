"use client";

import { useLocalStorage } from "@/hooks/localStorage";
import { Quiz } from "@/interfaces/Quiz";
import { Submission } from "@/interfaces/Submission";
import {
	createSubmissionForQuiz,
	getSubmissionById,
} from "@/services/submission.client";
import { useEffect, useState } from "react";

import SubmissionPreview from "@/app/(components)/(submission)/SubmissionPreview";
import LoadingSpinner from "@/app/(components)/LoadingSpinner";
import QuestionStepper from "./QuestionStepper";

type Props = {
	quiz: Quiz;
};

const DoQuiz = (props: Props) => {
	const { quiz } = props;

	const [submissionId, setSubmissionId] = useLocalStorage(
		`submissionId-${quiz.slug}`,
		""
	);

	const [submission, setSubmission] = useState<Submission>();

	useEffect(() => {
		// Create a new submission if there is no submissionId in localStorage
		if (!submissionId) {
			createSubmissionForQuiz(quiz?.id).then((s) => {
				setSubmissionId(s?.id?.toString());
				setSubmission(s);
			});
		}
	}, []);

	useEffect(() => {
		if (submissionId) {
			getSubmissionById(submissionId).then((submission) => {
				setSubmission(submission);
			});
		}
	}, []);

	if (!submission) {
		return <LoadingSpinner />;
	}

	return !!submission?.submittedDate ? (
		<SubmissionPreview quiz={quiz} submission={submission} />
	) : (
		<QuestionStepper quiz={quiz} submission={submission} />
	);
};

export default DoQuiz;
