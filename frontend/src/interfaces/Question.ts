import { Base } from "./Base";
import { QuestionOption } from "./QuestionOption";

export interface Question extends Base {
	quizId: string;
	text: string;
	options: QuestionOption[];
}
