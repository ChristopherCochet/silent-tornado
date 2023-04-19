import protectedFetch from "@/utils/protectedFetch";
import { DashboardHome } from "./DashboardHome";

const getAllQuizzes = async () => {
	const quizzes = await protectedFetch(
		`${process.env.BACKEND_URL_SERVER_SIDE}/quiz`
	);

	return { quizzes };
};

export default async function DashboardHomepage() {
	const { quizzes } = await getAllQuizzes();

	return <DashboardHome quizzes={quizzes} />;
}
