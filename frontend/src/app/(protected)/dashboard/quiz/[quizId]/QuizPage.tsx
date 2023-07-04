"use client";
import { PageHeading } from "@/app/(components)/PageHeading";
import { Quiz } from "@/interfaces/Quiz";
import { User } from "@/interfaces/User";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import AddQuestionButton from "./(question)/AddQuestionButton";
import EditQuestionStepper from "./(question)/EditQuestionStepper";

type Props = {
	quiz: Quiz;
	me: User;
};

const QuizPage = (props: Props) => {
	const { quiz, me } = props;
	return (
		<Stack spacing={1} alignItems="center">
			<PageHeading
				title="Editor"
				description={
					<Typography color="text.secondary">
						This is the editor page. You can update the quiz
						settings and introduction, and add questions here. The
						stepper below is a preview of the quiz.
					</Typography>
				}
			/>
			<Container maxWidth="lg" disableGutters>
				<Stack spacing={1}>
					<EditQuestionStepper quiz={quiz} me={me} />
					<Box
						sx={{
							display: "flex",
							justifyContent: "flex-end",
						}}
					>
						<AddQuestionButton quiz={quiz} />
					</Box>
				</Stack>
			</Container>
		</Stack>
	);
};

export default QuizPage;
