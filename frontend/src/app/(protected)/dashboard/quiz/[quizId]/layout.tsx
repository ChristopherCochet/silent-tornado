import { getQuizById } from "@/services/quiz";
import QuizLayout from "./QuizLayout";

export default async function DashboardLayout({ children, params }) {
	const quiz = await getQuizById(params.quizId);

	return <QuizLayout quiz={quiz}>{children}</QuizLayout>;
}
