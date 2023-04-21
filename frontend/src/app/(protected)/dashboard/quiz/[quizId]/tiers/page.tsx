import protectedFetch from "@/utils/protectedFetch";
import { Tiers } from "./Tiers";

const getQuizById = async (quizId: string) => {
	const response = await protectedFetch(
		`${process.env.BACKEND_URL_SERVER_SIDE}/quiz/id/${quizId}`
	);

	return response;
};

const TiersPage = async ({ params }) => {
	const { quizId } = params;
	const quiz = await getQuizById(quizId);
	return <Tiers quiz={quiz} />;
};

export default TiersPage;
