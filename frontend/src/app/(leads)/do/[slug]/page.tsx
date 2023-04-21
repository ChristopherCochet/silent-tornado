import { Quiz } from "@/interfaces/Quiz";
import { getQuizBySlug } from "@/services/quiz";

const LeadPage = async ({ params }) => {
	const { slug } = params;

	const quiz: Quiz = await getQuizBySlug(slug);

	return <div></div>;
};

export default LeadPage;
