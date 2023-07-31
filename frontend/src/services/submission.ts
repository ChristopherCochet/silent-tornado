import { Submission } from "@/interfaces/Submission";
import enhancedFetch from "@/utils/enhancedFetch";

export const getSubmissionsByQuizId = async (
  quizId: string
): Promise<Submission[]> => {
  try {
    const response = await enhancedFetch({
      url: `/submission?quizId=${quizId}`,
      isProtected: true,
    });

    const submissions = (await response.data) as Submission[];
    return submissions;
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const getSubmissionById = async (
  submissionId: string
): Promise<Submission | undefined> => {
  try {
    const response = await enhancedFetch({
      url: `/submission/${submissionId}`,
      isProtected: true,
    });
    const submission = (await response.data) as Submission;
    return submission;
  } catch (error) {
    console.error(error);
    return undefined;
  }
};
