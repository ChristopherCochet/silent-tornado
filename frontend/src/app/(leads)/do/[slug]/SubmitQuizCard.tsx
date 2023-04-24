"use client";

import { EmailAddressController } from "@/app/(components)/(input)/EmailAddressController";
import { useNavigation } from "@/hooks";
import { Quiz } from "@/interfaces/Quiz";
import { Submission } from "@/interfaces/Submission";
import mutateFetch from "@/utils/mutateFetch";
import { LoadingButton } from "@mui/lab";
import { Card, CardActions, CardContent, CardHeader } from "@mui/material";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";

type Props = {
	quiz: Quiz;
	submission: Submission;
};

const SubmitQuizCard = (props: Props) => {
	const { quiz, submission } = props;

	const [isLoading, setIsLoading] = useState(false);
	const [isPending, startTransition] = useTransition();
	const router = useNavigation();

	const isMutating = isLoading || isPending;

	const defaultValues = {
		...submission,
	};

	const { control, handleSubmit } = useForm<Submission>({
		defaultValues,
	});

	const onSubmit = async (data: Submission) => {
		const newSubmission = {
			...submission,
			...data,
		};

		setIsLoading(true);
		await mutateFetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/submission`,
			{ data: newSubmission, method: "POST", credentials: "include" }
		);
		setIsLoading(false);
		startTransition(() => {
			router.refresh();
		});
	};

	return (
		<Card>
			<form onSubmit={handleSubmit(onSubmit)}>
				<CardHeader title="Submit Quiz" />
				<CardContent>
					<EmailAddressController
						control={control}
						name="email"
						label="Email"
						required={true}
						fullWidth
					/>
				</CardContent>
				<CardActions
					sx={{
						justifyContent: "flex-end",
					}}
				>
					<LoadingButton
						loading={isMutating}
						disabled={isMutating}
						type="submit"
						variant="contained"
					>
						Submit
					</LoadingButton>
				</CardActions>
			</form>
		</Card>
	);
};

export default SubmitQuizCard;
