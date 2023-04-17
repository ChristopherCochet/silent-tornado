"use client";

import { Delete, Edit, Preview } from "@mui/icons-material";
import { IconButton, Stack } from "@mui/material";

type Props = {
	showPreview: boolean;
	setShowPreview: (showPreview: boolean) => void;
	handleClickDelete: () => void;
};

const QuestionCardHeaderAction = (props: Props) => {
	const { showPreview, setShowPreview, handleClickDelete } = props;

	const handleClickTogglePreview = () => {
		setShowPreview(!showPreview);
	};

	return (
		<Stack direction="row" spacing={1}>
			<IconButton onClick={handleClickTogglePreview}>
				{showPreview ? <Preview /> : <Edit />}
			</IconButton>
			<IconButton onClick={handleClickDelete}>
				<Delete />
			</IconButton>
		</Stack>
	);
};

export default QuestionCardHeaderAction;
