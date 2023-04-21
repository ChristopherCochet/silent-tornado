import protectedFetch from "@/utils/protectedFetch";
import QuestionsContainer from "./(question)/QuestionsContainer";

const getQuizById = async (quizId: string) => {
	const response = await protectedFetch(
		`${process.env.BACKEND_URL_SERVER_SIDE}/quiz/id/${quizId}`
	);

	return response;
};

export default async function QuizPage({ params }) {
	const { quizId } = params;

	const quiz = await getQuizById(quizId);

	return <QuestionsContainer quiz={quiz} />;
}
