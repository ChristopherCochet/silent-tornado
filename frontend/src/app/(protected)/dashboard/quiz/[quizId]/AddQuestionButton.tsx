"use client";

import { useNavigation } from "@/hooks";
import { Add } from "@mui/icons-material";
import { LoadingButton } from "@mui/lab";
import { useState, useTransition } from "react";

type Props = {
	quizId: number;
};

const AddQuestionButton = (props: Props) => {
	const { quizId } = props;

	const [isLoading, setIsLoading] = useState(false);
	const [isPending, startTransition] = useTransition();

	const isMutating = isLoading || isPending;

	const router = useNavigation();

	const handleClick = async () => {
		setIsLoading(true);
		await fetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/question`,
			{
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					quiz_id: quizId,
					text: "New Question",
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
