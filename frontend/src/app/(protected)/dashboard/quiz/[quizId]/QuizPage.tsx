"use client";
import { PageHeading } from "@/app/(components)/PageHeading";
import { Quiz } from "@/interfaces/Quiz";
import { User } from "@/interfaces/User";
import Stack from "@mui/material/Stack";
import EditQuestionStepper from "./(question)/EditQuestionStepper";

type Props = {
	quiz: Quiz;
	me: User;
};

const QuizPage = (props: Props) => {
	const { quiz, me } = props;
	return (
		<Stack spacing={1}>
			<PageHeading
				title="Quiz home"
				description="This is the quiz home page. You can update the quiz introduction page and add questions here. The stepper below is a preview of the quiz."
			/>
			<EditQuestionStepper quiz={quiz} me={me} />
		</Stack>
	);
};

export default QuizPage;
