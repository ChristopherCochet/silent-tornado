"use client";

import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { addQuestion } from "@/services/question.client";
import Add from "@mui/icons-material/Add";
import LoadingButton, { LoadingButtonProps } from "@mui/lab/LoadingButton";

import { useState, useTransition } from "react";

type Props = LoadingButtonProps & {
	quizId: string;
	onClickAdd?: () => void;
};

const AddQuestionButton = (props: Props) => {
	const { quizId, onClickAdd, ...rest } = props;
	const [isLoading, setIsLoading] = useState(false);
	const [isPending, startTransition] = useTransition();

	const isMutating = isLoading || isPending;
	const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

	const router = useNavigation();

	const handleClick = async () => {
		try {
			setIsLoading(true);
			await addQuestion({ quizId });
			setIsLoading(false);
			startTransition(() => {
				router.refresh();
				showSuccessSnackbar("Question added successfully");
				if (onClickAdd) onClickAdd();
			});
		} catch (error) {
			setIsLoading(false);
			showErrorSnackbar("Something went wrong, please try again later");
		}
	};

	return (
		<div>
			<LoadingButton
				variant="contained"
				startIcon={<Add />}
				onClick={() => {
					handleClick();
				}}
				disabled={isMutating}
				loading={isMutating}
				{...rest}
			>
				Add Question
			</LoadingButton>
		</div>
	);
};

export default AddQuestionButton;
