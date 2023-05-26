import { getQuizById } from "@/services/quiz";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Tiers } from "./Tiers";

export const metadata: Metadata = {
	title: "Tiers",
};

const TiersPage = async ({ params }) => {
	const { quizId } = params;
	const quiz = await getQuizById(quizId);
	if (!quiz) {
		notFound();
	}
	return <Tiers quiz={quiz} />;
};

export default TiersPage;
