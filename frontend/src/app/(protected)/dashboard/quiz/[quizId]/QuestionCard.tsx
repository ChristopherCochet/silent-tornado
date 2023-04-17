"use client";

import { useNavigation } from "@/hooks";
import { Question } from "@/interfaces/Question";
import { Card, CardContent, CardHeader } from "@mui/material";
import { useState, useTransition } from "react";
import DeleteQuestionWarningDialog from "./DeleteQuestionWarningDialog";
import EditQuestionCard from "./EditQuestionCard";
import PreviewQuestionCard from "./PreviewQuestionCard";
import QuestionCardHeaderAction from "./QuestionCardHeaderAction";

type Props = {
	question: Question;
};

const QuestionCard = (props: Props) => {
	const { question } = props;

	const { id, text, options } = question;
	const [isPending, startTransition] = useTransition();
	const router = useNavigation();

	const [isEditing, setIsEditing] = useState(false);
	const [openDeleteWarningDialog, setOpenDeleteWarningDialog] =
		useState(false);

	const [isLoading, setIsLoading] = useState(false);

	const isMutating = isLoading || isPending;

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
				}
			/>
			<CardContent>
				{isEditing ? (
					<EditQuestionCard question={question} />
				) : (
					<PreviewQuestionCard question={question} />
				)}
			</CardContent>
		</Card>
	);
};

export default QuestionCard;
