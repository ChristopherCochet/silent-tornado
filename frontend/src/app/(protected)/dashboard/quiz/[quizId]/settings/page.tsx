import { getQuizById } from "@/services/quiz";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Settings } from "./Settings";

export const metadata: Metadata = {
	title: "Quiz settings",
};

const Page = async ({ params }) => {
	const { quizId } = params;
	const quiz = await getQuizById(quizId);
	if (!quiz) {
		notFound();
	}

	return <Settings quiz={quiz} />;
};

export default Page;
