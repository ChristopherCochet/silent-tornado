"use client";

import { CreateQuizFormDialog } from "@/components/CreateQuizForm";
import { Add } from "@mui/icons-material";
import { Button } from "@mui/material";
import { useState } from "react";

type Props = {};

const AddQuizButton = (props: Props) => {
	const [formDialogOpen, setFormDialogOpen] = useState(false);

	return (
		<div>
			<Button
				startIcon={<Add />}
				variant="contained"
				onClick={() => setFormDialogOpen(true)}
			>
				Create new quiz
			</Button>
			<CreateQuizFormDialog
				open={formDialogOpen}
				onClose={() => setFormDialogOpen(false)}
			/>
		</div>
	);
};

export default AddQuizButton;
