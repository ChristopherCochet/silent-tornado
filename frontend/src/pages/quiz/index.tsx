import { AppShell } from "@/components/AppShell";
import { CreateQuizFormDialog } from "@/components/CreateQuizForm";
import { QuizCard } from "@/components/QuizCard";
import { Quiz } from "@/interfaces/Quiz";
import { Button, Grid, Stack } from "@mui/material";
import axios from "axios";
import { GetServerSideProps, InferGetServerSidePropsType } from "next";
import { useState } from "react";

export default function QuizzesPage(
	props: InferGetServerSidePropsType<typeof getServerSideProps>
) {
	const { quizzes } = props;
	const [formDialogOpen, setFormDialogOpen] = useState(false);

	return (
		<AppShell currentPage="quiz">
			<Stack spacing={2}>
				<Grid container direction="row">
					{quizzes.map((quiz: Quiz) => (
						<Grid key={quiz.id} item xs={6}>
							<QuizCard quiz={quiz} />
						</Grid>
					))}
				</Grid>
				<div>
					<Button
						variant="outlined"
						onClick={() => setFormDialogOpen(true)}
					>
						Create new quiz
					</Button>
					<CreateQuizFormDialog
						open={formDialogOpen}
						onClose={() => setFormDialogOpen(false)}
					/>
				</div>
			</Stack>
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
