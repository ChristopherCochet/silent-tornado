import { AppShell } from "@/components/AppShell";
import axios from "axios";
import { GetServerSideProps, InferGetServerSidePropsType } from "next";

export default function QuizPage(
	props: InferGetServerSidePropsType<typeof getServerSideProps>
) {
	return (
		<AppShell currentPage="quiz">
			<h1>Quiz Page: {props.quiz.id}</h1>
		</AppShell>
	);
}

const getQuizById = async (quizId: string, cookieHeader: string) => {
	const response = await axios.get(
		`${process.env.BACKEND_URL_SERVER_SIDE}/quiz/${quizId}`,
		{
			withCredentials: true,
			headers: {
				Cookie: cookieHeader,
			},
		}
	);

	return response;
};

export const getServerSideProps: GetServerSideProps = async (context) => {
	const { quizId } = context.query;

	const { data: quiz } = await getQuizById(
		quizId as string,
		context.req.headers.cookie as string
	);

	return {
		props: {
			quiz,
		},
	};
};
