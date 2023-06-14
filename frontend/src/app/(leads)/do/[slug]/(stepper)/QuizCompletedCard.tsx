"use client";

import { Quiz } from "@/interfaces/Quiz";
import { Submission } from "@/interfaces/Submission";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Image from "next/image";

type Props = {
	quiz: Quiz;
	submission: Submission;
};

const QuizCompletedCard = (props: Props) => {
	return (
		<Card
			sx={(theme) => ({
				[theme.breakpoints.up("sm")]: {
					width: "70%",
				},
				width: "100%",
			})}
		>
			<CardContent>
				<Stack spacing={2} alignItems="center">
					<Box
						sx={(theme) => ({
							[theme.breakpoints.up("sm")]: {
								width: "120px",
								height: "120px",
							},
							width: "100px",
							height: "100px",
							position: "relative",
						})}
					>
						<Image
							src="/images/icons/check-yes.svg"
							alt={"Quiz completed"}
							fill
							style={{
								objectFit: "contain",
							}}
						/>
					</Box>
					<Stack alignItems="center" spacing={2}>
						<Typography variant="h5" textAlign="center">
							Congrats, you have completed the quiz!
						</Typography>
						<Typography textAlign="center">
							Thank you for participating. We have sent you an
							email with your results.
						</Typography>
					</Stack>
				</Stack>
			</CardContent>
		</Card>
	);
};

export default QuizCompletedCard;
