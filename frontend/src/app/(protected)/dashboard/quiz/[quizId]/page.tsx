import { getMe } from "@/services/auth";
import { getQuizById } from "@/services/quiz";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import QuizPage from "./QuizPage";

export const metadata: Metadata = {
	title: "Quiz Home",
};

export default async function QuizHomePage({ params }) {
	const { quizId } = params;

	const quiz = await getQuizById(quizId);
	const me = await getMe();
	if (!quiz || !me) {
		notFound();
	}

	return <QuizPage quiz={quiz} me={me} />;
}
