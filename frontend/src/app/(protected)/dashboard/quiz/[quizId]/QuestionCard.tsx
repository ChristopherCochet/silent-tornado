"use client";

import { Question } from "@/interfaces/Question";
import {
	Card,
	CardContent,
	CardHeader,
	FormControl,
	FormControlLabel,
	Radio,
	RadioGroup,
	Stack,
	Typography,
} from "@mui/material";
import { ChangeEvent, useState } from "react";

type Props = {
	question: Question;
};

const QuestionCard = (props: Props) => {
	const { question } = props;

	const { id, text, options } = question;

	const [value, setValue] = useState("female");

	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		setValue((event.target as HTMLInputElement).value);
	};

	return (
		<Card>
			<CardHeader title={`Question ${id}`} />
			<CardContent>
				<Stack spacing={1}>
					<Typography>{text}</Typography>
					<FormControl>
						<RadioGroup
							aria-labelledby="demo-controlled-radio-buttons-group"
							name="controlled-radio-buttons-group"
							value={value}
							onChange={handleChange}
						>
							{options.map((choice) => (
								<FormControlLabel
									key={choice.id}
									value={choice.text}
									control={<Radio />}
									label={choice.text}
								/>
							))}
						</RadioGroup>
					</FormControl>
				</Stack>
			</CardContent>
		</Card>
	);
};

export default QuestionCard;
