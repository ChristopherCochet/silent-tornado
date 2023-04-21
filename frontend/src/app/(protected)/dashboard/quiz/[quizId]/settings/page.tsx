import protectedFetch from "@/utils/protectedFetch";
import { Settings } from "./Settings";

const getQuizById = async (quizId: string) => {
	const response = await protectedFetch(
		`${process.env.BACKEND_URL_SERVER_SIDE}/quiz/id/${quizId}`
	);

	return response;
};

const Page = async ({ params }) => {
	const { quizId } = params;
	const quiz = await getQuizById(quizId);

	return <Settings quiz={quiz} />;
};

export default Page;
