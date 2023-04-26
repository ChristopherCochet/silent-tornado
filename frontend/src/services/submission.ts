import { Submission } from "@/interfaces/Submission";
import protectedFetch from "@/utils/protectedFetch";

export const getSubmissionsByQuizId = async (
	quizId: string
): Promise<Submission[]> => {
	return protectedFetch(
		`${process.env.BACKEND_URL_SERVER_SIDE}/submission/all?quiz_id=${quizId}`
	);
};

export const getSubmissionById = async (
	submissionId: string
): Promise<Submission> => {
	return protectedFetch(
		`${process.env.BACKEND_URL_SERVER_SIDE}/submission/id/${submissionId}`
	);
};
