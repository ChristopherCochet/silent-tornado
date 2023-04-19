"use client";

import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import { useForm } from "react-hook-form";

import { useNavigation } from "@/hooks";
import { useCreateQuiz } from "@/services/quiz";
import { LoadingButton } from "@mui/lab";
import {
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	Stack,
} from "@mui/material";

interface CreateQuizFormDialogProps {
	open: boolean;
	onClose: () => void;
}

export function CreateQuizFormDialog(props: CreateQuizFormDialogProps) {
	const { open, onClose } = props;

	const { createQuiz, isLoading } = useCreateQuiz();
	const router = useNavigation();

	const defaultValues = {
		title: "",
	};

	const { control, handleSubmit, reset } = useForm<{
		title: string;
	}>({ defaultValues });

	const onSubmit = (input: { title: string }) => {
		createQuiz(input);
		router.refresh();
	};

	const onEnter = () => {
		// unfortunately, the timeout is needed due to a limitation of
		// react-hook-form and MUI dialogs
		setTimeout(() => {
			reset(defaultValues);
		}, 100);
	};

	return (
		<Dialog
			open={open}
			onClose={onClose}
			TransitionProps={{ onEnter }}
			fullWidth
			maxWidth="sm"
		>
			<form onSubmit={handleSubmit(onSubmit)}>
				<DialogTitle>Create Quiz</DialogTitle>
				<DialogContent>
					<Stack spacing={2} sx={{ pt: 1 }}>
						<TextFieldController
							name="title"
							label="Title"
							variant="outlined"
							control={control}
						/>
					</Stack>
				</DialogContent>
				<DialogActions>
					<Button onClick={onClose} color="inherit">
						Cancel
					</Button>
					<LoadingButton
						onClick={onClose}
						type="submit"
						variant="outlined"
						disabled={isLoading}
					>
						Submit
					</LoadingButton>
				</DialogActions>
			</form>
		</Dialog>
	);
}
