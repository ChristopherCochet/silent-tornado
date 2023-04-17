"use client";

import { Question } from "@/interfaces/Question";
import {
	Card,
	CardContent,
	CardHeader,
	FormControl,
	FormControlLabel,
	FormLabel,
	Radio,
	RadioGroup,
} from "@mui/material";
import { ChangeEvent, useState } from "react";

type Props = {
	question: Question;
};

const QuestionCard = (props: Props) => {
	const { question } = props;

	const { title, choices } = question;

	const [value, setValue] = useState("female");

	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		setValue((event.target as HTMLInputElement).value);
	};

	return (
		<Card>
			<CardHeader title={title} />
			<CardContent>
				<FormControl>
					<FormLabel id="demo-controlled-radio-buttons-group">
						Select One
					</FormLabel>
					<RadioGroup
						aria-labelledby="demo-controlled-radio-buttons-group"
						name="controlled-radio-buttons-group"
						value={value}
						onChange={handleChange}
					>
						{choices.map((choice) => (
							<FormControlLabel
								key={choice.id}
								value={choice.title}
								control={<Radio />}
								label={choice.title}
							/>
						))}
					</RadioGroup>
				</FormControl>
			</CardContent>
		</Card>
	);
};

export default QuestionCard;
