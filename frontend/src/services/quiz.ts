import protectedFetch from "@/utils/protectedFetch";
import convertKeysToCamelCase from "@/utils/snakeToCamelCase";

export const getQuizById = async (quizId: string) => {
	const response = await protectedFetch(
		`${process.env.BACKEND_URL_SERVER_SIDE}/quiz/id/${quizId}`
	);

	return response;
};

export const getQuizBySlug = async (slug: string) => {
	return fetch(`${process.env.BACKEND_URL_SERVER_SIDE}/quiz/slug/${slug}`)
		.then(async (response) => {
			if (response.ok) {
				const obj = await response.json();
				return convertKeysToCamelCase(obj);
			} else {
				throw new Error(`HTTP error! status: ${response.status}`);
			}
		})
		.catch((error) => {
			console.error(error);
			throw error;
		});
};
