import { getQuizById } from "@/services/quiz";
import { Settings } from "./Settings";

const Page = async ({ params }) => {
	const { quizId } = params;
	const quiz = await getQuizById(quizId);

	return <Settings quiz={quiz} />;
};

export default Page;
