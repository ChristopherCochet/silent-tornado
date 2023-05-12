"use client";

import { EmailAddressController } from "@/app/(components)/(input)/EmailAddressController";
import { useNavigation } from "@/hooks";
import { Submission } from "@/interfaces/Submission";
import performMutation from "@/utils/performMutation";
import Send from "@mui/icons-material/Send";
import { LoadingButton } from "@mui/lab";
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
		const newSubmission = {
			...submission,
			...data,
		};

		setIsLoading(true);
		await performMutation(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/submission/${submission.id}`,
			{ data: newSubmission, method: "PUT", credentials: "include" }
		);
		setIsLoading(false);
		startTransition(() => {
			router.refresh();
			router.hardReload();
		});
	};

	return (
		<form onSubmit={handleSubmit(onSubmit)}>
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
					>
						Submit
					</LoadingButton>
				</Box>
			</Stack>
		</form>
	);
};

export default SubmitQuizForm;
