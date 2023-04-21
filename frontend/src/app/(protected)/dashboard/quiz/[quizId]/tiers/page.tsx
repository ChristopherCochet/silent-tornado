import { getQuizById } from "@/services/quiz";
import { Tiers } from "./Tiers";

const TiersPage = async ({ params }) => {
	const { quizId } = params;
	const quiz = await getQuizById(quizId);
	return <Tiers quiz={quiz} />;
};

export default TiersPage;
