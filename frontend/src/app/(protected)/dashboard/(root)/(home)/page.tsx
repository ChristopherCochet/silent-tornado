import { getAllQuizzes } from "@/services/quiz";
import { Metadata } from "next";
import { DashboardHome } from "./DashboardHome";

export const metadata: Metadata = {
	title: "Home",
};

export default async function DashboardHomepage() {
	const quizzes = await getAllQuizzes();

	return <DashboardHome quizzes={quizzes} />;
}
