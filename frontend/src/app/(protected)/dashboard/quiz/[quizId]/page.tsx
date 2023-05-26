import { getMe } from "@/services/auth";
import { getQuizById } from "@/services/quiz";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import EditQuestionStepper from "./(question)/EditQuestionStepper";

export const metadata: Metadata = {
	title: "Questions",
};

export default async function QuizPage({ params }) {
	const { quizId } = params;

	const quiz = await getQuizById(quizId);
	const me = await getMe();
	if (!quiz || !me) {
		notFound();
	}

	return <EditQuestionStepper quiz={quiz} me={me} />;
}
