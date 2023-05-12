"use client";

import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { SelectController } from "@/app/(components)/(input)/SelectController";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import { useNavigation } from "@/hooks";
import { QuestionOption } from "@/interfaces/QuestionOption";
import performMutation from "@/utils/performMutation";
import Delete from "@mui/icons-material/Delete";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import ListItem from "@mui/material/ListItem";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import { useState, useTransition } from "react";
import DeleteQuestionOptionWarningDialog from "./DeleteQuestionOptionWarningDialog";

type Props = {
	option: QuestionOption;
};

const EditQuestionOptionListItem = (props: Props) => {
	const { option } = props;

	const [hovered, setHovered] = useState(false);
	const [deleteOptionDialogOpen, setDeleteOptionDialogOpen] = useState(false);

	const [isPending, startTransition] = useTransition();
	const router = useNavigation();

	const defaultValues = {
		...option,
	};

	const { control } = useAutosaveForm({
		defaultValues,
		onSave: async (data) => {
			await performMutation(
				`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/question_option/${option.id}`,
				{
					data: { ...defaultValues, ...data },
					headers: {
						"Content-Type": "application/json",
					},
					method: "PUT",
					credentials: "include",
				}
			);

			startTransition(() => {
				router.refresh();
			});
		},
		mode: "onChange",
	});

	const handleMouseEnter = () => {
		setHovered(true);
	};

	const handleMouseLeave = () => {
		setHovered(false);
	};

	return (
		<ListItem
			onMouseEnter={handleMouseEnter}
			onMouseLeave={handleMouseLeave}
			sx={{
				pl: 0,
			}}
		>
			<Stack direction="row" spacing={1} alignItems="center">
				<TextFieldController
					control={control}
					name="text"
					label="Option text"
					required
				/>
				{/* <NumberFieldController
					control={control}
					name="score"
					label="Score"
					required
				/> */}
				<SelectController
					control={control}
					name="score"
					label="Score"
					required
					type="number"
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
					<IconButton onClick={() => setDeleteOptionDialogOpen(true)}>
						<Delete />
					</IconButton>
				</Box>
				<DeleteQuestionOptionWarningDialog
					open={deleteOptionDialogOpen}
					onClose={() => setDeleteOptionDialogOpen(false)}
					option={option}
				/>
			</Stack>
		</ListItem>
	);
};

export default EditQuestionOptionListItem;
