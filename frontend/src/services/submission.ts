import { Submission } from "@/interfaces/Submission";
import protectedFetch from "@/utils/protectedFetch";

export const getSubmissionsByQuizId = async (
	quizId: string
): Promise<Submission[]> => {
	return protectedFetch(
		`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/submission?quizId=${quizId}`,
		{ next: { revalidate: 10 } }
	);
};

export const getSubmissionById = async (
	submissionId: string
): Promise<Submission> => {
	return protectedFetch(
		`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/submission/${submissionId}`,
		{ next: { revalidate: 10 } }
	);
};
