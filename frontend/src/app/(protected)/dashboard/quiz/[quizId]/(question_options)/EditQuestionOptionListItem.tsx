"use client";

import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { NumberFieldController } from "@/app/(components)/(input)/NumberFieldController";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import { useNavigation } from "@/hooks";
import { QuestionOption } from "@/interfaces/QuestionOption";
import mutateFetch from "@/utils/mutateFetch";
import { Delete } from "@mui/icons-material";
import {
	Box,
	IconButton,
	ListItemButton,
	ListItemIcon,
	Radio,
	Stack,
} from "@mui/material";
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
			await mutateFetch(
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
		<ListItemButton
			onMouseEnter={handleMouseEnter}
			onMouseLeave={handleMouseLeave}
			sx={{
				// on hover don't show shadow
				"&:hover": {
					backgroundColor: "transparent",
				},
			}}
		>
			<ListItemIcon>
				<Radio color="primary" checked={false} />
			</ListItemIcon>
			<Stack direction="row" spacing={1} alignItems="center">
				<TextFieldController
					control={control}
					name="text"
					label="Option text"
					required
				/>
				<NumberFieldController
					control={control}
					name="score"
					label="Assigned score"
					required
				/>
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
		</ListItemButton>
	);
};

export default EditQuestionOptionListItem;
