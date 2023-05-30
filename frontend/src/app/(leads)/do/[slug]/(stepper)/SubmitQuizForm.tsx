"use client";

import { EmailAddressController } from "@/app/(components)/(input)/EmailAddressController";
import { useNavigation } from "@/hooks/navigation";
import { Submission } from "@/interfaces/Submission";
import { submitQuiz } from "@/services/submission.client";
import Send from "@mui/icons-material/Send";
import LoadingButton from "@mui/lab/LoadingButton";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";

type Props = {
	submission: Submission;
};

const SubmitQuizForm = (props: Props) => {
	const { submission } = props;

	const [isLoading, setIsLoading] = useState(false);
	const [isPending, startTransition] = useTransition();
	const router = useNavigation();

	const isMutating = isLoading || isPending;

	const defaultValues = {
		...submission,
	};

	const { control, handleSubmit, watch } = useForm<Partial<Submission>>({
		defaultValues,
	});

	const onSubmit = async (data: Submission) => {
		setIsLoading(true);
		await submitQuiz(submission.id, data);
		setIsLoading(false);
		startTransition(() => {
			router.refresh();
			router.hardReload();
		});
	};

	return (
		<form id={"submit-quiz-form"} onSubmit={handleSubmit(onSubmit)}>
			<Stack spacing={1}>
				<EmailAddressController
					control={control}
					name="email"
					label="Email"
					required={true}
					fullWidth
				/>
				<Box
					sx={{
						display: "flex",
						justifyContent: "flex-end",
					}}
				>
					<LoadingButton
						loading={isMutating}
						disabled={
							!watch("email") ||
							isMutating ||
							!!submission.email ||
							!!submission.submittedDate
						}
						type="submit"
						variant="contained"
						startIcon={<Send />}
						form={"submit-quiz-form"}
					>
						Submit
					</LoadingButton>
				</Box>
			</Stack>
		</form>
	);
};

export default SubmitQuizForm;
