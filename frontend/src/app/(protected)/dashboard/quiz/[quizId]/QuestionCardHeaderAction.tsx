"use client";

import { Delete, Edit, Visibility } from "@mui/icons-material";
import { IconButton, Stack } from "@mui/material";

type Props = {
	isEditing: boolean;
	setIsEditing: (isEditing: boolean) => void;
	handleClickDelete: () => void;
};

const QuestionCardHeaderAction = (props: Props) => {
	const { isEditing, setIsEditing, handleClickDelete } = props;

	const handleClickTogglePreview = () => {
		setIsEditing(!isEditing);
	};

	return (
		<Stack direction="row" spacing={1}>
			<IconButton onClick={handleClickTogglePreview}>
				{isEditing ? <Visibility /> : <Edit />}
			</IconButton>
			<IconButton onClick={handleClickDelete}>
				<Delete />
			</IconButton>
		</Stack>
	);
};

export default QuestionCardHeaderAction;
