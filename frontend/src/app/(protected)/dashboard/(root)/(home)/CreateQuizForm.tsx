"use client";

import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import { useForm } from "react-hook-form";

import { useNavigation } from "@/hooks";
import { CreateQuizInput, createQuiz } from "@/services/quiz.client";
import { LoadingButton } from "@mui/lab";
import {
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	Stack,
} from "@mui/material";
import { useState, useTransition } from "react";

interface CreateQuizFormDialogProps {
	open: boolean;
	onClose: () => void;
}

export function CreateQuizFormDialog(props: CreateQuizFormDialogProps) {
	const { open, onClose } = props;

	const router = useNavigation();
	const [isLoading, setIsLoading] = useState(false);
	const [isPending, startTransition] = useTransition();
	const isMutating = isLoading || isPending;

	const defaultValues: CreateQuizInput = {
		title: "",
	};

	const { control, handleSubmit, reset } = useForm<CreateQuizInput>({
		defaultValues,
	});

	const onSubmit = async (input: CreateQuizInput) => {
		setIsLoading(true);
		await createQuiz(input);
		setIsLoading(false);
		startTransition(() => {
			router.refresh();
		});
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
							required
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
						disabled={isMutating}
						loading={isMutating}
					>
						Submit
					</LoadingButton>
				</DialogActions>
			</form>
		</Dialog>
	);
}
