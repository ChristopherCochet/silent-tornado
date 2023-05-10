import { Quiz } from "@/interfaces/Quiz";
import customFetch from "@/utils/customFetch";
import protectedFetch from "@/utils/protectedFetch";

export const getQuizById = async (quizId: string): Promise<Quiz> => {
	return protectedFetch(
		`${process.env.BACKEND_URL_SERVER_SIDE}/quiz/id/${quizId}`,
		{
			next: {
				revalidate: 5,
			},
		}
	);
};

export const getQuizBySlug = async (slug: string): Promise<Quiz> => {
	return customFetch(
		`${process.env.BACKEND_URL_SERVER_SIDE}/quiz/slug/${slug}`,
		{
			next: {
				revalidate: 5,
			},
		}
	);
};

export const getAllQuizzes = async (): Promise<Quiz[]> => {
	return protectedFetch(`${process.env.BACKEND_URL_SERVER_SIDE}/quiz/all`, {
		next: {
			revalidate: 5,
		},
	});
};
