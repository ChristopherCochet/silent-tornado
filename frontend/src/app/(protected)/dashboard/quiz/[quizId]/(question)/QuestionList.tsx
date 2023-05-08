"use client";

import { Question } from "@/interfaces/Question";
import Stack from "@mui/material/Stack";
import QuestionCard from "./QuestionCard";

type Props = {
	questions?: Question[];
};

const QuestionList = (props: Props) => {
	const { questions = [] } = props;

	return (
		<Stack spacing={2}>
			{questions.map((question, index) => (
				<QuestionCard
					key={question.id}
					index={index}
					question={question}
					isEditable
				/>
			))}
		</Stack>
	);
};

export default QuestionList;
