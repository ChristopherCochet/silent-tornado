import { AppShell } from "@/components/AppShell";
import { GetServerSideProps, InferGetServerSidePropsType } from "next";

export default function QuizPage(
	props: InferGetServerSidePropsType<typeof getServerSideProps>
) {
	const { quizId } = props;

	return (
		<AppShell currentPage="quiz">
			<h1>Quiz Page: {quizId}</h1>
		</AppShell>
	);
}

export const getServerSideProps: GetServerSideProps = async (context) => {
	const { quizId } = context.query;
	return {
		props: {
			quizId,
		},
	};
};
