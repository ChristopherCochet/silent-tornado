"use client";

import { useNavigation } from "@/hooks";
import { Question } from "@/interfaces/Question";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import { useState, useTransition } from "react";
import DeleteQuestionWarningDialog from "./DeleteQuestionWarningDialog";
import EditQuestion from "./EditQuestion";
import PreviewQuestion from "./PreviewQuestion";
import QuestionCardHeaderAction from "./QuestionCardHeaderAction";

type Props = {
	question: Question;
	index: number;
	isEditable?: boolean;
};

const QuestionCard = (props: Props) => {
	const { question, index, isEditable = false } = props;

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
		<Card onClick={() => setIsEditing(true)}>
			<CardHeader
				title={`Question ${index + 1}`}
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
						selectedAnswer={question.options[0].id}
					/>
				)}
			</CardContent>
		</Card>
	);
};

export default QuestionCard;
