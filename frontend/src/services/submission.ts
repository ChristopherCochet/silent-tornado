import { Submission } from "@/interfaces/Submission";
import protectedFetch from "@/utils/protectedFetch";

export const getSubmissionsByQuizId = async (
  quizId: string
): Promise<Submission[]> => {
  try {
    const response = await protectedFetch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/submission?quizId=${quizId}`,
      { cache: "no-store" }
    );
    const submissions = (await response.json()) as Submission[];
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
    const response = await protectedFetch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/submission/${submissionId}`,
      { next: { revalidate: 10 } }
    );
    const submission = (await response.json()) as Submission;
    return submission;
  } catch (error) {
    console.error(error);
    return undefined;
  }
};
