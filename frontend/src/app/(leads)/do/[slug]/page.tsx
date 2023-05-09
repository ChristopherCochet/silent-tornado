import { getQuizBySlug } from "@/services/quiz";
import { Metadata } from "next";
import DoQuiz from "./DoQuiz";

export const metadata: Metadata = {
	title: "Do Quiz",
};

const LeadPage = async ({ params }) => {
	const { slug } = params;

	const quiz = await getQuizBySlug(slug);

	return <DoQuiz quiz={quiz} />;
};

export default LeadPage;
