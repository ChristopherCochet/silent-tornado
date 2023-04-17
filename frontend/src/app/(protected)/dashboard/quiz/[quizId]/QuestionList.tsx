"use client";

import { Question } from "@/interfaces/Question";
import { Stack } from "@mui/material";
import QuestionCard from "./QuestionCard";

type Props = {
	questions?: Question[];
};

const QuestionList = (props: Props) => {
	const {
		questions = [
			{
				id: "1",
				text: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolorem soluta aliquid animi placeat mollitia aspernatur quasi, illum nesciunt. Tempore fugiat omnis eius quas molestiae facere et, in, doloremque earum nobis, voluptatem voluptatum quod neque eligendi est ipsam deleniti atque voluptates!",
				options: [
					{ id: "1", text: "Choice 1", score: 100 },
					{ id: "2", text: "Choice 2", score: 0 },
					{ id: "3", text: "Choice 3", score: 0 },
					{ id: "4", text: "Choice 4", score: 0 },
				],
			},
			{
				id: "2",
				text: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolorem soluta aliquid animi placeat mollitia aspernatur quasi, illum nesciunt. Tempore fugiat omnis eius quas molestiae facere et, in, doloremque earum nobis, voluptatem voluptatum quod neque eligendi est ipsam deleniti atque voluptates!",
				options: [
					{ id: "1", text: "Choice 1", score: 100 },
					{ id: "2", text: "Choice 2", score: 0 },
					{ id: "3", text: "Choice 3", score: 0 },
					{ id: "4", text: "Choice 4", score: 0 },
				],
			},
			{
				id: "3",
				text: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolorem soluta aliquid animi placeat mollitia aspernatur quasi, illum nesciunt. Tempore fugiat omnis eius quas molestiae facere et, in, doloremque earum nobis, voluptatem voluptatum quod neque eligendi est ipsam deleniti atque voluptates!",
				options: [
					{ id: "1", text: "Choice 1", score: 100 },
					{ id: "2", text: "Choice 2", score: 0 },
					{ id: "3", text: "Choice 3", score: 0 },
					{ id: "4", text: "Choice 4", score: 0 },
				],
			},
		],
	} = props;

	return (
		<Stack spacing={2}>
			{questions.map((question) => (
				<QuestionCard key={question.id} question={question} />
			))}
		</Stack>
	);
};

export default QuestionList;
