"use client";

import { Add } from "@mui/icons-material";
import { Button } from "@mui/material";

type Props = {};

const AddQuestionButton = (props: Props) => {
	const handleClick = () => {};

	return (
		<div>
			<Button
				variant="contained"
				startIcon={<Add />}
				onClick={handleClick}
			>
				Add Question
			</Button>
		</div>
	);
};

export default AddQuestionButton;
