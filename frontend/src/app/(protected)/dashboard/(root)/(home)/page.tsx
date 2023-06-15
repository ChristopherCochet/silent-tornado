import { getCompany } from "@/services/company";
import { getAllQuizzes } from "@/services/quiz";
import { Metadata } from "next";
import { DashboardHome } from "./DashboardHome";

export const metadata: Metadata = {
	title: "Home",
};

export default async function DashboardHomepage() {
	const quizzes = await getAllQuizzes();
	const company = await getCompany();
	const quizzesCap = company?.quizzesCap || 0;

	return <DashboardHome quizzes={quizzes} quizzesCap={quizzesCap} />;
}
