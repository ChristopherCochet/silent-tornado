"use client";

import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { SelectController } from "@/app/(components)/(input)/SelectController";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { QuestionOption } from "@/interfaces/QuestionOption";
import { updateQuestionOption } from "@/services/questionOptions.client";
import { Draggable } from "@hello-pangea/dnd";
import Box from "@mui/material/Box";
import ListItem from "@mui/material/ListItem";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import { useState, useTransition } from "react";
import DeleteQuestionOptionButton from "./DeleteQuestionOptionButton";

type Props = {
	option: QuestionOption;
	index: number;
};

const EditQuestionOptionListItem = (props: Props) => {
	const { option, index } = props;

	const [hovered, setHovered] = useState(false);

	const [isPending, startTransition] = useTransition();
	const router = useNavigation();
	const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

	const onSave = async (data: Partial<QuestionOption>) => {
		try {
			await updateQuestionOption(option.id, data);
			showSuccessSnackbar("Question option updated successfully");
			startTransition(() => {
				router.refresh();
			});
		} catch (error) {
			showErrorSnackbar("Failed to update question option");
		}
	};

	const { control } = useAutosaveForm<Partial<QuestionOption>>({
		defaultValues: {
			...option,
		},
		onSave,
		mode: "onChange",
	});

	const handleMouseEnter = () => {
		setHovered(true);
	};

	const handleMouseLeave = () => {
		setHovered(false);
	};

	return (
		<Draggable draggableId={option.id} index={index}>
			{(provided) => (
				<ListItem
					ref={provided.innerRef}
					{...provided.draggableProps}
					{...provided.dragHandleProps}
					onMouseEnter={handleMouseEnter}
					onMouseLeave={handleMouseLeave}
					sx={{
						pl: 0,
					}}
				>
					<Stack
						direction="row"
						spacing={1}
						alignItems="center"
						sx={{
							width: "100%",
						}}
					>
						<TextFieldController
							control={control}
							name="text"
							label="Option text"
							required
							fullWidth
						/>
						<SelectController
							control={control}
							name="score"
							label="Score"
							type="number"
							sx={{
								minWidth: "100px",
								mr: 2,
							}}
						>
							{Array.from({ length: 6 }, (_, i) => (
								<MenuItem key={i} value={i}>
									{i}
								</MenuItem>
							))}
						</SelectController>
						<Box
							sx={{
								visibility: hovered ? "visible" : "hidden",
							}}
						>
							<DeleteQuestionOptionButton option={option} />
						</Box>
					</Stack>
				</ListItem>
			)}
		</Draggable>
	);
};

export default EditQuestionOptionListItem;
