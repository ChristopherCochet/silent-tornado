"use client";

import { Quiz } from "@/interfaces/Quiz";
import { Submission } from "@/interfaces/Submission";
import {
	createSubmissionForQuiz,
	getSubmissionById,
} from "@/services/submission.client";
import { useEffect, useState } from "react";
import { useLocalStorage } from "./localStorage";

function useSubmission(quiz: Quiz): Submission | undefined {
	const [submissionId, setSubmissionId] = useLocalStorage(
		`submissionId-${quiz.slug}`,
		""
	);

	const [submission, setSubmission] = useState<Submission>();

	useEffect(() => {
		async function createAndRetrieveSubmission() {
			// Create a new submission if there is no submissionId in localStorage
			if (!submissionId) {
				const newSubmission = await createSubmissionForQuiz(quiz?.id);
				setSubmissionId(newSubmission?.id?.toString());
				setSubmission(newSubmission);
			} else {
				const existingSubmission = await getSubmissionById(
					submissionId
				);

				// In the case that the submissionId in localStorage is invalid
				if (!existingSubmission) {
					setSubmissionId("");
					return;
				}

				setSubmission(existingSubmission);
			}
		}

		createAndRetrieveSubmission();
	}, []);

	return submission;
}

export default useSubmission;
