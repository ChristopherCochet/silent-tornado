"use client";

import { Add } from "@mui/icons-material";
import { Button } from "@mui/material";
import { useState } from "react";
import AddQuestionDialog from "./AddQuestionDialog";

type Props = {};

const AddQuestionButton = (props: Props) => {
	const [open, setOpen] = useState(false);
	const onClose = () => setOpen(false);

	return (
		<div>
			<Button
				variant="contained"
				startIcon={<Add />}
				onClick={() => setOpen(true)}
			>
				Add Question
			</Button>
			<AddQuestionDialog open={open} onClose={onClose} />
		</div>
	);
};

export default AddQuestionButton;
