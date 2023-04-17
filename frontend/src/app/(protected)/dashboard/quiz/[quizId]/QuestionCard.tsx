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

	const { text, options } = question;

	const [value, setValue] = useState("female");

	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		setValue((event.target as HTMLInputElement).value);
	};

	return (
		<Card>
			<CardHeader title={text} />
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
			</CardContent>
		</Card>
	);
};

export default QuestionCard;
