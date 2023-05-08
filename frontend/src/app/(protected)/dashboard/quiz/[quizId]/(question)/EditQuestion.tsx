"use client";

import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import { useNavigation } from "@/hooks";
import { Question } from "@/interfaces/Question";
import mutateFetch from "@/utils/mutateFetch";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import { useTransition } from "react";
import AddQuestionOptionButton from "../(question_options)/AddQuestionOptionButton";
import EditQuestionOptionListItem from "../(question_options)/EditQuestionOptionListItem";

type Props = {
	question: Question;
};

const EditQuestion = (props: Props) => {
	const { question } = props;
	const { text, options } = question;

	const [isPending, startTransition] = useTransition();

	const router = useNavigation();

	const defaultValues = {
		text,
	};

	const { control } = useAutosaveForm({
		defaultValues,
		onSave: async (data) => {
			await mutateFetch(
				`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/question/${question.id}`,
				{
					data,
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
					<EditQuestionOptionListItem
						key={option.id}
						option={option}
					/>
				))}
			</List>
			<AddQuestionOptionButton question={question} />
		</Stack>
	);
};

export default EditQuestion;
