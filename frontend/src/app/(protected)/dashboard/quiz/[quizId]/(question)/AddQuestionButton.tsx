"use client";

import { useNavigation } from "@/hooks";
import performMutation from "@/utils/performMutation";
import Add from "@mui/icons-material/Add";
import { LoadingButton } from "@mui/lab";
import { useState, useTransition } from "react";

type Props = {
	quizId: string;
};

const AddQuestionButton = (props: Props) => {
	const { quizId } = props;

	const [isLoading, setIsLoading] = useState(false);
	const [isPending, startTransition] = useTransition();

	const isMutating = isLoading || isPending;

	const router = useNavigation();

	const handleClick = async () => {
		setIsLoading(true);
		await performMutation(`http://localhost:3000/api/question`, {
			method: "POST",
			data: { quizId, text: "New Question" },
		});
		setIsLoading(false);
		startTransition(() => {
			router.refresh();
		});
	};

	return (
		<div>
			<LoadingButton
				variant="contained"
				startIcon={<Add />}
				onClick={handleClick}
				disabled={isMutating}
				loading={isMutating}
			>
				Add Question
			</LoadingButton>
		</div>
	);
};

export default AddQuestionButton;
