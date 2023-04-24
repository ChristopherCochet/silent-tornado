"use client";

import { EmailAddressController } from "@/app/(components)/(input)/EmailAddressController";
import { Quiz } from "@/interfaces/Quiz";
import {
	Button,
	Card,
	CardActions,
	CardContent,
	CardHeader,
} from "@mui/material";
import { useForm } from "react-hook-form";

type Props = {
	quiz: Quiz;
};

const SubmitQuizCard = (props: Props) => {
	const { quiz } = props;

	const { control, handleSubmit } = useForm({});

	const onSubmit = (data) => {
		console.log(data);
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
					<Button type="submit" variant="contained">
						Submit
					</Button>
				</CardActions>
			</form>
		</Card>
	);
};

export default SubmitQuizCard;
