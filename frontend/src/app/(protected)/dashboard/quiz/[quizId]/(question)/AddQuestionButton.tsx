"use client";

import { useNavigation } from "@/hooks/navigation";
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

	const router = useNavigation();

	const handleClick = async () => {
		setIsLoading(true);
		await addQuestion({ quizId, text: "New Question" });
		setIsLoading(false);
		startTransition(() => {
			router.refresh();
			if (onClickAdd) onClickAdd();
		});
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
