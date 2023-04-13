import { AppShell } from "@/components/AppShell";
import useProtectedFetch from "@/hooks/protectedFetch";
import QuizLayout from "./QuizLayout";

const getAllQuizzes = async () => {
	const response = await useProtectedFetch(
		`${process.env.BACKEND_URL_SERVER_SIDE}/quiz`
	);

	return { quizzes: await response.json() };
};

export default async function QuizzesPage() {
	const { quizzes } = await getAllQuizzes();

	return (
		<AppShell currentPage="quiz">
			<QuizLayout quizzes={quizzes} />
		</AppShell>
	);
}
