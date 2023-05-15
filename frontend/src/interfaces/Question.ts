import { Base } from "./Base";
import { QuestionOption } from "./QuestionOption";

export interface Question extends Base {
	text: string;
	options: QuestionOption[];
}
