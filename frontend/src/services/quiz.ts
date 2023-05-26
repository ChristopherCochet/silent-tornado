import { Quiz } from "@/interfaces/Quiz";
import protectedFetch from "@/utils/protectedFetch";

export const getQuizById = async (
	quizId: string
): Promise<Quiz | undefined> => {
	try {
		const response = await protectedFetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/quiz/${quizId}`,
			{
				cache: "no-store",
			}
		);
		if (!response.ok) return undefined;
		const quiz = (await response.json()) as Quiz;
		return quiz;
	} catch (error) {
		console.error(error);
		return undefined;
	}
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
	try {
		const response = await protectedFetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/quiz`,
			{
				cache: "no-store",
			}
		);
		const quizzes = (await response.json()) as Quiz[];
		return quizzes || [];
	} catch (error) {
		console.error(error);
		throw new Error("Error fetching quizzes");
	}
};
