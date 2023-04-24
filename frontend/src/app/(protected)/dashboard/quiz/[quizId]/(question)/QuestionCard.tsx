"use client";

import { useNavigation } from "@/hooks";
import { Question } from "@/interfaces/Question";
import { Card, CardContent, CardHeader } from "@mui/material";
import { useState, useTransition } from "react";
import DeleteQuestionWarningDialog from "./DeleteQuestionWarningDialog";
import EditQuestion from "./EditQuestion";
import PreviewQuestion from "./PreviewQuestion";
import QuestionCardHeaderAction from "./QuestionCardHeaderAction";

type Props = {
	question: Question;
	isEditable?: boolean;
	selectedAnswer?: number;
	onChangeAnswer?: (value: number) => void;
};

const QuestionCard = (props: Props) => {
	const {
		question,
		isEditable = false,
		selectedAnswer,
		onChangeAnswer,
	} = props;

	const { id, text, options } = question;
	const [isPending, startTransition] = useTransition();
	const router = useNavigation();

	const [isEditing, setIsEditing] = useState(false);
	const [openDeleteWarningDialog, setOpenDeleteWarningDialog] =
		useState(false);

	const [isLoading, setIsLoading] = useState(false);

	const isMutating = isLoading || isPending;

	const handleClickDelete = async () => {
		if (!isEditable) return;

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
					isEditable && (
						<>
							<QuestionCardHeaderAction
								isEditing={isEditing}
								setIsEditing={setIsEditing}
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
					)
				}
			/>
			<CardContent>
				{isEditing ? (
					<EditQuestion question={question} />
				) : (
					<PreviewQuestion
						question={question}
						selectedAnswer={selectedAnswer}
						onChangeAnswer={onChangeAnswer}
					/>
				)}
			</CardContent>
		</Card>
	);
};

export default QuestionCard;
