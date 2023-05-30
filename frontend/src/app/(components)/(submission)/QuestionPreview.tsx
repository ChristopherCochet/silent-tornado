"use client";

import useDerivedStateValue from "@/hooks/derivedState";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { Question } from "@/interfaces/Question";
import { Submission } from "@/interfaces/Submission";
import { updateAnswer } from "@/services/answer.client";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ChangeEvent, useTransition } from "react";

type Props = {
	question: Question;
	submission: Submission;
	readOnly?: boolean;
};

const QuestionPreview = (props: Props) => {
	const { question, submission, readOnly } = props;

	const [isPending, startTransition] = useTransition();
	const router = useNavigation();

	const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

	const [value, setValue] = useDerivedStateValue(
		(submission?.answers || [])
			.find((answer) => answer?.questionId === question?.id)
			?.questionOptionId?.toString() || "",
		[question, submission]
	);

	const handleChange = async (event: ChangeEvent<HTMLInputElement>) => {
		setValue((event.target as HTMLInputElement).value);
		try {
			await updateAnswer({
				id: (submission?.answers || []).find(
					(answer) => answer.questionId === question.id
				)?.id,
				submissionId: submission.id,
				questionId: question.id,
				questionOptionId: (event.target as HTMLInputElement).value,
			});
			showSuccessSnackbar("Answer updated successfully");
			startTransition(() => router.refresh());
		} catch (error) {
			showErrorSnackbar("Failed to update answer");
		}
	};

	return (
		<Stack spacing={1}>
			<Typography>{question?.text || ""}</Typography>
			<FormControl>
				<RadioGroup
					aria-labelledby="demo-controlled-radio-buttons-group"
					name="controlled-radio-buttons-group"
					value={value}
					onChange={handleChange}
				>
					{(question?.options || []).map((option) => {
						return (
							<FormControlLabel
								key={option?.id}
								value={option?.id}
								control={<Radio />}
								label={option?.text}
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
