import { AppShell } from "@/components/AppShell";
import { FormDialog } from "@/components/FormDialog";
import { Button, List, ListItem } from "@mui/material";
import axios from "axios";
import { GetServerSideProps, InferGetServerSidePropsType } from "next";
import { useState } from "react";

const CreateQuizForm = () => {
	return <>Hehehe</>;
};

export default function QuizzesPage(
	props: InferGetServerSidePropsType<typeof getServerSideProps>
) {
	const { quizzes } = props;
	const [formDialogOpen, setFormDialogOpen] = useState(false);

	return (
		<AppShell currentPage="quiz">
			<List>
				{quizzes.map((quiz: any) => (
					<ListItem key={quiz.id}>{quiz.title}</ListItem>
				))}
			</List>
			<div>
				<Button onClick={() => setFormDialogOpen(true)}>
					Create new quiz
				</Button>
				<FormDialog
					open={formDialogOpen}
					onClose={() => setFormDialogOpen(false)}
					onSubmit={() => setFormDialogOpen(false)}
					title="Create new quiz"
					description="Enter the name of the quiz"
					form={<CreateQuizForm />}
				/>
			</div>
		</AppShell>
	);
}

const getAllQuizzes = async (cookieHeader: string) => {
	const response = await axios.get(
		`${process.env.BACKEND_URL_SERVER_SIDE}/quiz`,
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
	const { data: quizzes } = await getAllQuizzes(
		context.req.headers.cookie as string
	);
	return {
		props: {
			quizzes,
		},
	};
};
