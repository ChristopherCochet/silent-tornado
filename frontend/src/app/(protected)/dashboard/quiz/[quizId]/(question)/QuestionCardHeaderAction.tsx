"use client";

import Delete from "@mui/icons-material/Delete";
import Edit from "@mui/icons-material/Edit";
import Visibility from "@mui/icons-material/Visibility";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";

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
