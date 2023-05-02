"use client";

import { EmailAddressController } from "@/app/(components)/(input)/EmailAddressController";
import { useNavigation } from "@/hooks";
import { Quiz } from "@/interfaces/Quiz";
import { Submission } from "@/interfaces/Submission";
import mutateFetch from "@/utils/mutateFetch";
import { ChevronLeft } from "@mui/icons-material";
import SendIcon from "@mui/icons-material/Send";
import { LoadingButton } from "@mui/lab";
import {
	Box,
	Button,
	Card,
	CardActions,
	CardContent,
	CardHeader,
	LinearProgress,
} from "@mui/material";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";

type Props = {
	quiz: Quiz;
	submission: Submission;
	handleClickPrevious: () => void;
};

const SubmitQuizCard = (props: Props) => {
	const { quiz, submission, handleClickPrevious } = props;

	const [isLoading, setIsLoading] = useState(false);
	const [isPending, startTransition] = useTransition();
	const router = useNavigation();

	const isMutating = isLoading || isPending;

	const defaultValues = {
		...submission,
	};

	const { control, handleSubmit } = useForm<Partial<Submission>>({
		defaultValues,
	});

	const onSubmit = async (data: Submission) => {
		const newSubmission = {
			...submission,
			...data,
		};

		setIsLoading(true);
		await mutateFetch(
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
				<CardActions>
					<Box
						width="100%"
						justifyContent="space-between"
						alignItems="center"
						display="flex"
					>
						<Button
							size="small"
							onClick={handleClickPrevious}
							startIcon={<ChevronLeft />}
						>
							Previous
						</Button>
						<Box sx={{ width: "60%" }}>
							<LinearProgress variant="determinate" value={100} />
						</Box>
						<LoadingButton
							loading={isMutating}
							disabled={
								isMutating ||
								!!submission.email ||
								!!submission.submittedDate
							}
							type="submit"
							variant="contained"
							startIcon={<SendIcon />}
						>
							Submit
						</LoadingButton>
					</Box>
				</CardActions>
			</form>
		</Card>
	);
};

export default SubmitQuizCard;
