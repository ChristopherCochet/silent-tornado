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
};

const PreviewQuestionCard = (props: Props) => {
	const { question } = props;
	const { text, options } = question;
	const [value, setValue] = useState(options[0]?.text ?? "");

	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		setValue((event.target as HTMLInputElement).value);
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
					{options.map((option) => (
						<FormControlLabel
							key={option.id}
							value={option.text}
							control={<Radio />}
							label={option.text}
						/>
					))}
				</RadioGroup>
			</FormControl>
		</Stack>
	);
};

export default PreviewQuestionCard;
