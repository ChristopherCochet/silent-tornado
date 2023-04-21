import { getQuizById } from "@/services/quiz";
import QuestionsContainer from "./(question)/QuestionsContainer";

export default async function QuizPage({ params }) {
	const { quizId } = params;

	const quiz = await getQuizById(quizId);

	return <QuestionsContainer quiz={quiz} />;
}
