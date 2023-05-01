"use client";

import { useNavigation } from "@/hooks";
import { Question } from "@/interfaces/Question";
import { Submission } from "@/interfaces/Submission";
import { updateAnswer } from "@/services/answer.client";
import {
	FormControl,
	FormControlLabel,
	Radio,
	RadioGroup,
	Stack,
	Typography,
} from "@mui/material";
import { ChangeEvent, useState, useTransition } from "react";

type Props = {
	question: Question;
	submission: Submission;
	readOnly?: boolean;
};

const QuestionPreview = (props: Props) => {
	const { question, submission, readOnly } = props;
	const { text, options } = question;

	const [isPending, startTransition] = useTransition();
	const router = useNavigation();

	console.log(
		(submission?.answers || []).find(
			(answer) => answer.questionId === question.id
		)
	);

	const [value, setValue] = useState(
		(submission?.answers || [])
			.find((answer) => answer.questionId === question.id)
			?.questionOptionId?.toString() ?? ""
	);

	const handleChange = async (event: ChangeEvent<HTMLInputElement>) => {
		if (readOnly) return;
		setValue((event.target as HTMLInputElement).value);

		await updateAnswer({
			id: (submission?.answers || []).find(
				(answer) => answer.questionId === question.id
			)?.id,
			submissionId: submission.id,
			questionId: question.id,
			questionOptionId: parseInt(
				(event.target as HTMLInputElement).value
			),
		}).then(() => startTransition(() => router.refresh()));
	};

	return (
		<Stack spacing={1}>
			<Typography>{text}</Typography>
			<FormControl>
				<RadioGroup
					aria-labelledby="demo-controlled-radio-buttons-group"
					name="controlled-radio-buttons-group"
					value={value}
					onChange={handleChange}
				>
					{options.map((option) => {
						return (
							<FormControlLabel
								key={option.id}
								value={option.id}
								control={<Radio />}
								label={option.text}
								disabled={readOnly}
							/>
						);
					})}
				</RadioGroup>
			</FormControl>
		</Stack>
	);
};

export default QuestionPreview;
