"use client";

import { Quiz } from "@/interfaces/Quiz";
import { Submission } from "@/interfaces/Submission";
import {
	createSubmissionForQuiz,
	getSubmissionById,
} from "@/services/submission.client";
import { useEffect, useState } from "react";
import { useLocalStorage } from "./localStorage";
import { useNavigation } from "./navigation";

function useSubmission(quiz: Quiz): Submission | undefined {
	const router = useNavigation();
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
				try {
					const existingSubmission = await getSubmissionById(
						submissionId
					);
					setSubmission(existingSubmission);
				} catch (error) {
					console.log(error);
					setSubmissionId("");
					router.hardReload();
					return;
				}
			}
		}

		createAndRetrieveSubmission();
	}, []);

	return submission;
}

export default useSubmission;
