import { getQuizById } from "@/services/quiz";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { QuizTiersPage } from "./QuizTiersPage";

export const metadata: Metadata = {
	title: "Tiers",
};

const Page = async ({ params }) => {
	const { quizId } = params;
	const quiz = await getQuizById(quizId);
	if (!quiz) {
		notFound();
	}

	return <QuizTiersPage quiz={quiz} />;
};

export default Page;
