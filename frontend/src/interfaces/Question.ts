import { QuestionOptions } from "./QuestionOptions";

export interface Question {
	id: number;
	text: string;
	options: QuestionOptions[];
}
