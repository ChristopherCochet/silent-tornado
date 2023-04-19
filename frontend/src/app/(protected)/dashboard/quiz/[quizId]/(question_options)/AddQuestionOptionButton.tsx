"use client";

import { useNavigation } from "@/hooks";
import { Question } from "@/interfaces/Question";
import { Add } from "@mui/icons-material";
import { LoadingButton } from "@mui/lab";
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
		await fetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/question_option`,
			{
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					question_id: question.id,
					text: `Option ${question.options.length + 1}`,
					score: 0,
				}),
				credentials: "include",
			}
		);
		// The timeout is to add a nice loading effect
		await new Promise((resolve) => setTimeout(resolve, 500));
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
