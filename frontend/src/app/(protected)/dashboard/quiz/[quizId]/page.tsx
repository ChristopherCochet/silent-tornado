import protectedFetch from "@/utils/protectedFetch";
import AddQuestionButton from "./AddQuestionButton";
import QuestionList from "./QuestionList";
import QuestionsContainer from "./QuestionsContainer";

const getQuizById = async (quizId: string) => {
	const response = await protectedFetch(
		`${process.env.BACKEND_URL_SERVER_SIDE}/quiz/${quizId}`
	);

	return response.json();
};

export default async function QuizPage({ params }) {
	const { quizId } = params;

	const quiz = await getQuizById(quizId);

	return (
		<QuestionsContainer>
			<QuestionList />
			<AddQuestionButton />
		</QuestionsContainer>
	);
}
