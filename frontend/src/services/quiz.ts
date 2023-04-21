import customFetch from "@/utils/customFetch";
import protectedFetch from "@/utils/protectedFetch";

export const getQuizById = async (quizId: string) => {
	const response = await protectedFetch(
		`${process.env.BACKEND_URL_SERVER_SIDE}/quiz/id/${quizId}`
	);

	return response;
};

export const getQuizBySlug = async (slug: string) => {
	return customFetch(
		`${process.env.BACKEND_URL_SERVER_SIDE}/quiz/slug/${slug}`
	);
};
