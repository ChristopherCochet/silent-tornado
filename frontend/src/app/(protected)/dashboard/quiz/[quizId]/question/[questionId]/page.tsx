import { getQuizById } from "@/services/quiz";
import { notFound } from "next/navigation";
import QuestionPage from "./QuestionPage";

type Props = {
	params: {
		quizId: string;
		questionId: string;
	};
};

const Page = async (props: Props) => {
	const {
		params: { quizId, questionId },
	} = props;

	const quiz = await getQuizById(quizId);

	const question = (quiz?.questions || []).find(
		(question) => question.id === questionId
	);

	if (!quiz || !question) {
		notFound();
	}

	return <QuestionPage quiz={quiz} question={question} />;
};

export default Page;
