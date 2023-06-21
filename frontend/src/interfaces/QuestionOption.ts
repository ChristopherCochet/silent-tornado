import { Base } from "./Base";

export interface QuestionOption extends Base {
	text: string;
	score: number;
	position: number;
}
