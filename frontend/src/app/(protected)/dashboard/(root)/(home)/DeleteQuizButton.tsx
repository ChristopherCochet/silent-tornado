"use client";
import { ConfirmationDialog } from "@/app/(components)/ConfirmationDialog";
import { useNavigation } from "@/hooks/navigation";
import { deleteQuiz } from "@/services/quiz.client";
import DeleteIcon from "@mui/icons-material/Delete";
import Button from "@mui/material/Button";
import { useState, useTransition } from "react";

type Props = {
	quizId: string;
};

const DeleteQuizButton = (props: Props) => {
	const { quizId } = props;
	const [deleteQuizDialogOpen, setDeleteQuizDialogOpen] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const [isPending, startTransition] = useTransition();
	const router = useNavigation();

	const isMutating = isLoading || isPending;

	const handleDelete = async () => {
		setIsLoading(true);
		await deleteQuiz(quizId);
		setIsLoading(false);
		setDeleteQuizDialogOpen(false);
		startTransition(() => {
			router.refresh();
		});
	};
	return (
		<div>
			<Button
				color="error"
				startIcon={<DeleteIcon />}
				onClick={() => setDeleteQuizDialogOpen(true)}
			>
				Delete
			</Button>
			<ConfirmationDialog
				title="Delete Quiz"
				message="Are you sure you want to delete this quiz?"
				open={deleteQuizDialogOpen}
				onCancel={() => setDeleteQuizDialogOpen(false)}
				onContinue={() => handleDelete()}
				careful
				waiting={isMutating}
			/>
		</div>
	);
};

export default DeleteQuizButton;
