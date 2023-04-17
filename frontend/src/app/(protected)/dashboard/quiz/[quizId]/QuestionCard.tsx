"use client";

import { useNavigation } from "@/hooks";
import { Question } from "@/interfaces/Question";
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
import { ChangeEvent, useState, useTransition } from "react";
import DeleteQuestionWarningDialog from "./DeleteQuestionWarningDialog";
import QuestionCardHeaderAction from "./QuestionCardHeaderAction";

type Props = {
	question: Question;
};

const QuestionCard = (props: Props) => {
	const { question } = props;

	const { id, text, options } = question;
	const [isPending, startTransition] = useTransition();
	const router = useNavigation();

	const [value, setValue] = useState(options[0]?.text ?? "");
	const [showPreview, setShowPreview] = useState(false);
	const [openDeleteWarningDialog, setOpenDeleteWarningDialog] =
		useState(false);

	const [isLoading, setIsLoading] = useState(false);

	const isMutating = isLoading || isPending;

	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		setValue((event.target as HTMLInputElement).value);
	};

	const handleClickDelete = async () => {
		setIsLoading(true);
		await fetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/question/${id}`,
			{
				method: "DELETE",
				credentials: "include",
			}
		);
		await new Promise((resolve) => setTimeout(resolve, 500));
		setIsLoading(false);
		startTransition(() => {
			router.refresh();
			setOpenDeleteWarningDialog(false);
		});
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
							disabled={isMutating}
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
