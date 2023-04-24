"use client";

import { Question } from "@/interfaces/Question";
import {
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
	selectedAnswer?: number;
	onChangeAnswer?: (value: number) => void;
};

const PreviewQuestion = (props: Props) => {
	const { question, selectedAnswer = null, onChangeAnswer } = props;
	const { text, options } = question;
	const [value, setValue] = useState<number | null>(selectedAnswer);

	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		setValue(Number(event.target.value));

		if (onChangeAnswer) onChangeAnswer(Number(event.target.value));
	};

	return (
		<Stack spacing={1}>
			<Typography>{text}</Typography>
			<FormControl>
				<RadioGroup
					aria-labelledby="demo-controlled-radio-buttons-group"
					name="controlled-radio-buttons-group"
					value={value}
					onChange={handleChange}
				>
					{options.map((option) => {
						return (
							<FormControlLabel
								key={option.id}
								value={option.id}
								control={<Radio />}
								label={option.text}
							/>
						);
					})}
				</RadioGroup>
			</FormControl>
		</Stack>
	);
};

export default PreviewQuestion;
