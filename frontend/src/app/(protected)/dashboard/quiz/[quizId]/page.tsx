import { AppShell } from "@/components/AppShell";
import useProtectedFetch from "@/hooks/protectedFetch";

const getQuizById = async (quizId: string) => {
	const response = await useProtectedFetch(
		`${process.env.BACKEND_URL_SERVER_SIDE}/quiz/${quizId}`
	);

	return response.json();
};

export default async function QuizPage({ params }) {
	const { quizId } = params;

	const quiz = await getQuizById(quizId);

	return (
		<AppShell currentPage="quiz">
			<h1>Quiz Page: {quiz.id}</h1>
		</AppShell>
	);
}
