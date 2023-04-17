"use client";

import { useAutosaveForm } from "@/components/input/Autosave";
import { TextFieldController } from "@/components/input/TextFieldController";
import { Question } from "@/interfaces/Question";
import { List, Stack } from "@mui/material";
import AddQuestionOptionButton from "./AddQuestionOptionButton";
import EditQuestionOptionListItem from "./EditQuestionOptionListItem";

type Props = {
	question: Question;
};

const EditQuestionCard = (props: Props) => {
	const { question } = props;
	const { text, options } = question;

	const defaultValues = {
		text,
		options,
	};

	const { control } = useAutosaveForm({
		defaultValues,
		onSave: async (data) => {
			console.log(data);
		},
		mode: "onChange",
	});

	return (
		<Stack spacing={1}>
			<TextFieldController
				control={control}
				name="text"
				label="Question Text"
				multiline
				minRows={3}
			/>
			<List>
				{options.map((option) => (
					<EditQuestionOptionListItem option={option} />
				))}
			</List>
			<AddQuestionOptionButton question={question} />
		</Stack>
	);
};

export default EditQuestionCard;
