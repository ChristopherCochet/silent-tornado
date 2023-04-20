"use client";

import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import { useForm } from "react-hook-form";

import { useNavigation } from "@/hooks";
import mutateFetch from "@/utils/mutateFetch";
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

	const defaultValues = {
		title: "",
	};

	const { control, handleSubmit, reset } = useForm<{
		title: string;
	}>({ defaultValues });

	const onSubmit = async (input: { title: string }) => {
		setIsLoading(true);
		await mutateFetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/quiz`,
			{
				data: input,
				method: "POST",
				credentials: "include",
			}
		);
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
