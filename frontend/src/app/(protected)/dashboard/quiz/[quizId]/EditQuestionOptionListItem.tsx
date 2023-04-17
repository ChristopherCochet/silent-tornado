"use client";

import { QuestionOption } from "@/interfaces/QuestionOption";
import { Delete } from "@mui/icons-material";
import {
	Box,
	IconButton,
	ListItemButton,
	ListItemIcon,
	ListItemSecondaryAction,
	ListItemText,
	Radio,
} from "@mui/material";
import { useState } from "react";
import DeleteQuestionOptionWarningDialog from "./DeleteQuestionOptionWarningDialog";

type Props = {
	option: QuestionOption;
};

const EditQuestionOptionListItem = (props: Props) => {
	const { option } = props;

	const [hovered, setHovered] = useState(false);
	const [deleteOptionDialogOpen, setDeleteOptionDialogOpen] = useState(false);

	const handleMouseEnter = () => {
		setHovered(true);
	};

	const handleMouseLeave = () => {
		setHovered(false);
	};

	return (
		<ListItemButton
			onMouseEnter={handleMouseEnter}
			onMouseLeave={handleMouseLeave}
		>
			<ListItemIcon>
				<Radio color="primary" checked={false} />
			</ListItemIcon>
			<ListItemText primary={option.text} />
			<ListItemSecondaryAction>
				<Box
					sx={{
						visibility: hovered ? "visible" : "hidden",
						display: "flex",
					}}
				>
					<IconButton onClick={() => setDeleteOptionDialogOpen(true)}>
						<Delete />
					</IconButton>
				</Box>
				<DeleteQuestionOptionWarningDialog
					open={deleteOptionDialogOpen}
					onClose={() => setDeleteOptionDialogOpen(false)}
					option={option}
				/>
			</ListItemSecondaryAction>
		</ListItemButton>
	);
};

export default EditQuestionOptionListItem;
