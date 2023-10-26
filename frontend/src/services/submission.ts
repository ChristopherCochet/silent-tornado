import { Submission } from "@/interfaces/Submission";
import serverSideFetch from "@/utils/serverSideFetch";
import { cache } from "react";

export const getSubmissionsByQuizId = cache(
  async (quizId: string): Promise<Submission[]> => {
    try {
      const response = await serverSideFetch({
        url: `/submission?quizId=${quizId}`,
        isProtected: true,
      });

      const submissions = (await response.data) as Submission[];
      return submissions;
    } catch (error) {
      console.error(error);
      return [];
    }
  }
);

export const getSubmissionById = cache(
  async (submissionId: string): Promise<Submission | undefined> => {
    try {
      const response = await serverSideFetch({
        url: `/submission/${submissionId}`,
        isProtected: true,
      });
      const submission = (await response.data) as Submission;
      return submission;
    } catch (error) {
      console.error(error);
      return undefined;
    }
  }
);
