"use client";

import { useLocalStorage } from "@/hooks/localStorage";
import { useNavigation } from "@/hooks/navigation";
import { Quiz } from "@/interfaces/Quiz";
import { Submission } from "@/interfaces/Submission";
import {
  createSubmissionForQuiz,
  getSubmissionById,
} from "@/services/submission.client";
import { useEffect, useState } from "react";

function useSubmission(quiz: Quiz): Submission | undefined {
  const router = useNavigation();
  const [submissionId, setSubmissionId] = useLocalStorage(
    `submission-${quiz.slug}`,
    ""
  );

  const [submission, setSubmission] = useState<Submission | undefined>(
    undefined
  );

  useEffect(() => {
    async function createAndRetrieveSubmission() {
      // Create a new submission if there is no submissionId in localStorage
      if (!submissionId) {
        const newSubmission = await createSubmissionForQuiz(quiz?.slug);
        setSubmissionId(newSubmission?.id?.toString());
        setSubmission(newSubmission);
      } else {
        try {
          const existingSubmission = await getSubmissionById(submissionId);
          setSubmission(existingSubmission);
        } catch (error) {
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
