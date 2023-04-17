import { QuestionOption } from "./QuestionOption";

export interface Question {
	id: number;
	text: string;
	options: QuestionOption[];
}
