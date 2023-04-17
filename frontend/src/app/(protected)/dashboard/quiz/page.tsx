import protectedFetch from "@/utils/protectedFetch";
import QuizLayout from "./QuizLayout";

const getAllQuizzes = async () => {
	const quizzes = await protectedFetch(
		`${process.env.BACKEND_URL_SERVER_SIDE}/quiz`
	);

	return { quizzes };
};

export default async function QuizzesPage() {
	const { quizzes } = await getAllQuizzes();

	return <QuizLayout quizzes={quizzes} />;
}
