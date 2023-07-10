import { getQuizById } from "@/services/quiz";
import { notFound } from "next/navigation";
import QuizIntroductionPage from "./QuizIntroductionPage";

type Props = {
	params: {
		quizId: string;
	};
};

const Page = async (props: Props) => {
	const {
		params: { quizId },
	} = props;

	const quiz = await getQuizById(quizId);

	if (!quiz) {
		notFound();
	}

	return <QuizIntroductionPage quiz={quiz} />;
};

export default Page;
