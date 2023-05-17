import { Quiz } from "@/interfaces/Quiz";
import customFetch from "@/utils/customFetch";
import protectedFetch from "@/utils/protectedFetch";

export const getQuizById = async (quizId: string): Promise<Quiz> => {
	return protectedFetch(
		`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/quiz/${quizId}`,
		{ next: { revalidate: 10 } }
	);
};

export const getQuizBySlug = async (slug: string): Promise<Quiz> => {
	return customFetch(
		`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/quiz/slug/${slug}`,
		{ next: { revalidate: 10 } }
	);
};

export const getAllQuizzes = async (): Promise<Quiz[]> => {
	return protectedFetch(
		`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/quiz`,
		{
			next: { revalidate: 10 },
		}
	);
};
