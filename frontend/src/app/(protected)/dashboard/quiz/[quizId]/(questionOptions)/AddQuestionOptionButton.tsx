"use client";

import { useNavigation } from "@/hooks/navigation";
import { Question } from "@/interfaces/Question";
import { addQuestionOption } from "@/services/questionOptions.client";
import Add from "@mui/icons-material/Add";
import LoadingButton from "@mui/lab/LoadingButton";

import { useState, useTransition } from "react";

type Props = {
	question: Question;
};

const AddQuestionOptionButton = (props: Props) => {
	const { question } = props;

	const [isLoading, setIsLoading] = useState(false);
	const [isPending, startTransition] = useTransition();

	const isMutating = isLoading || isPending;

	const router = useNavigation();

	const handleClick = async () => {
		setIsLoading(true);
		await addQuestionOption(question?.id);
		setIsLoading(false);
		startTransition(() => {
			router.refresh();
		});
	};

	return (
		<div>
			<LoadingButton
				startIcon={<Add />}
				onClick={handleClick}
				disabled={isMutating}
				loading={isMutating}
			>
				Add Option
			</LoadingButton>
		</div>
	);
};

export default AddQuestionOptionButton;
