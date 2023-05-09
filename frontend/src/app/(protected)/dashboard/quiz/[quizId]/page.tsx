import { getQuizById } from "@/services/quiz";
import { Metadata } from "next";
import QuestionsContainer from "./(question)/QuestionsContainer";

export const metadata: Metadata = {
	title: "Questions",
};

export default async function QuizPage({ params }) {
	const { quizId } = params;

	const quiz = await getQuizById(quizId);

	return <QuestionsContainer quiz={quiz} />;
}
