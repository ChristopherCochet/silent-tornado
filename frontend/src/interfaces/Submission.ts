import { Answer } from "./Answer";
import { Base } from "./Base";

type Tier = "low" | "medium" | "high";

export interface Submission extends Base {
	quizSlug: string;
	email?: string;
	score?: number;
	points?: number;
	tier?: Tier;
	answers: Answer[];
	submittedDate?: Date;
}
