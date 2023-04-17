"use client";

import { Question } from "@/interfaces/Question";
import { useDeleteQuestion } from "@/services/question";
import {
	Card,
	CardContent,
	CardHeader,
	FormControl,
	FormControlLabel,
	Radio,
	RadioGroup,
	Stack,
	Typography,
} from "@mui/material";
import { ChangeEvent, useState } from "react";
import DeleteQuestionWarningDialog from "./DeleteQuestionWarningDialog";
import QuestionCardHeaderAction from "./QuestionCardHeaderAction";

type Props = {
	question: Question;
};

const QuestionCard = (props: Props) => {
	const { question } = props;

	const { id, text, options } = question;

	const [value, setValue] = useState(options[0]?.text ?? "");
	const [showPreview, setShowPreview] = useState(false);
	const [openDeleteWarningDialog, setOpenDeleteWarningDialog] =
		useState(false);

	const { deleteQuestion } = useDeleteQuestion(id);

	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		setValue((event.target as HTMLInputElement).value);
	};

	const handleClickDelete = () => {
		deleteQuestion();
	};

	return (
		<Card>
			<CardHeader
				title={`Question ${id}`}
				action={
					<>
						<QuestionCardHeaderAction
							showPreview={showPreview}
							setShowPreview={setShowPreview}
							handleClickDelete={() =>
								setOpenDeleteWarningDialog(true)
							}
						/>
						<DeleteQuestionWarningDialog
							open={openDeleteWarningDialog}
							handleClose={() =>
								setOpenDeleteWarningDialog(false)
							}
							handleDelete={handleClickDelete}
						/>
					</>
				}
			/>
			<CardContent>
				<Stack spacing={1}>
					<Typography>{text}</Typography>
					<FormControl>
						<RadioGroup
							aria-labelledby="demo-controlled-radio-buttons-group"
							name="controlled-radio-buttons-group"
							value={value}
							onChange={handleChange}
						>
							{options.map((option) => (
								<FormControlLabel
									key={option.id}
									value={option.text}
									control={<Radio />}
									label={option.text}
								/>
							))}
						</RadioGroup>
					</FormControl>
				</Stack>
			</CardContent>
		</Card>
	);
};

export default QuestionCard;
