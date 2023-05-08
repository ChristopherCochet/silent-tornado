"use client";

import { useNavigation } from "@/hooks";
import { QuestionOption } from "@/interfaces/QuestionOption";
import LoadingButton from "@mui/lab/LoadingButton";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { useState, useTransition } from "react";

type Props = {
	open: boolean;
	onClose: () => void;
	option: QuestionOption;
};

const DeleteQuestionOptionWarningDialog = (props: Props) => {
	const { open, onClose, option } = props;

	const router = useNavigation();
	const [isLoading, setIsLoading] = useState(false);
	const [isPending, startTransition] = useTransition();

	const isMutating = isLoading || isPending;

	const handleClickDelete = async () => {
		setIsLoading(true);
		await fetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/question_option/${option.id}`,
			{
				method: "DELETE",
				credentials: "include",
			}
		);
		await new Promise((resolve) => setTimeout(resolve, 500));
		setIsLoading(false);
		startTransition(() => {
			router.refresh();
			onClose();
		});
	};

	return (
		<Dialog open={open} onClose={onClose}>
			<DialogTitle>Delete Question Option</DialogTitle>
			<DialogContent>
				<DialogContentText>
					Are you sure you want to delete this question option?
				</DialogContentText>
			</DialogContent>
			<DialogActions>
				<Button onClick={onClose} color="inherit">
					Cancel
				</Button>
				<LoadingButton
					loading={isMutating}
					disabled={isMutating}
					onClick={handleClickDelete}
					color="error"
				>
					Delete
				</LoadingButton>
			</DialogActions>
		</Dialog>
	);
};

export default DeleteQuestionOptionWarningDialog;
