import { getQuizById } from "@/services/quiz";
import { notFound } from "next/navigation";
import QuizLayout from "./QuizLayout";

export default async function DashboardLayout({ children, params }) {
	const quiz = await getQuizById(params.quizId);
	if (!quiz) {
		notFound();
	}

	return <QuizLayout quiz={quiz}>{children}</QuizLayout>;
}
