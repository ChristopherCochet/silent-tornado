import { Quiz } from "@/interfaces/Quiz";
import convertKeysToCamelCase from "@/utils/snakeToCamelCase";

const getQuizBySlug = async (slug: string) => {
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

const LeadPage = async ({ params }) => {
	const { slug } = params;

	const quiz: Quiz = await getQuizBySlug(slug);

	return <div>{quiz.id}</div>;
};

export default LeadPage;
