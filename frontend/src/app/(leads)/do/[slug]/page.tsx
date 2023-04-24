import { getQuizBySlug } from "@/services/quiz";
import DoQuiz from "./DoQuiz";

const LeadPage = async ({ params }) => {
	const { slug } = params;

	const quiz = await getQuizBySlug(slug);

	return <DoQuiz quiz={quiz} />;
};

export default LeadPage;
