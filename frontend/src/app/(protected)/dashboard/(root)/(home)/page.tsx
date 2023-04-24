import { getAllQuizzes } from "@/services/quiz";
import { DashboardHome } from "./DashboardHome";

export default async function DashboardHomepage() {
	const quizzes = await getAllQuizzes();

	return <DashboardHome quizzes={quizzes} />;
}
