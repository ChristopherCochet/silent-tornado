import { Quiz } from "@/interfaces/Quiz";
import protectedFetch from "@/utils/protectedFetch";

export const getQuizById = async (quizId: string): Promise<Quiz> => {
	return protectedFetch(
		`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/quiz/${quizId}`,
		{ next: { revalidate: 10 } }
	);
};

export const getQuizBySlug = async (slug: string): Promise<Quiz> => {
	try {
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/quiz/slug/${slug}`,
			{ next: { revalidate: 10 } }
		);
		const quiz = (await response.json()) as Quiz;
		return quiz;
	} catch (error) {
		console.error(error);
		throw new Error("Error fetching quiz");
	}
};

export const getAllQuizzes = async (): Promise<Quiz[]> => {
	return protectedFetch(
		`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/quiz`,
		{
			cache: "no-store",
		}
	);
};
