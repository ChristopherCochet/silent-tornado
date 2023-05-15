import { Answer } from "./Answer";
import { Base } from "./Base";

export interface Submission extends Base {
	quizId: string;
	email?: string;
	score?: number;
	answers: Answer[];
	submittedDate?: Date;
}
