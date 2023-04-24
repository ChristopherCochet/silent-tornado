import { Quiz } from "@/interfaces/Quiz";
import { getQuizBySlug } from "@/services/quiz";
import DoQuiz from "./DoQuiz";

const LeadPage = async ({ params }) => {
	const { slug } = params;

	const quiz: Quiz = await getQuizBySlug(slug);

	return <DoQuiz quiz={quiz} />;
};

export default LeadPage;
