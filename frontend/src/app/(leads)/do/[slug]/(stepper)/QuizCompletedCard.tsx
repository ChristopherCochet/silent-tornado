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
		<Card>
			<CardContent>
				<Stack spacing={2} alignItems="center">
					<Stack alignItems="center">
						<Typography variant="h5">
							Congrats, you have completed the quiz!
						</Typography>
						<Typography>
							Thank you for participating. We have sent you an
							email with your results.
						</Typography>
					</Stack>

					<Box
						sx={{
							width: 490,
							height: 320,
							position: "relative",
						}}
					>
						<Image
							src="/images/backgrounds/success.webp"
							alt={"Quiz completed"}
							fill
							style={{
								objectFit: "contain",
							}}
						/>
					</Box>
				</Stack>
			</CardContent>
		</Card>
	);
};

export default QuizCompletedCard;
