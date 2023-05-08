"use client";

import { Question } from "@/interfaces/Question";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ChangeEvent, useState } from "react";

type Props = {
	question: Question;
	selectedAnswer: string;
	onChangeAnswer?: (value: string) => void;
};

const PreviewQuestion = (props: Props) => {
	const { question, selectedAnswer, onChangeAnswer } = props;
	const { text, options } = question;
	const [value, setValue] = useState<string>(selectedAnswer);

	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		setValue(event.target.value);

		if (onChangeAnswer) onChangeAnswer(event.target.value);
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
