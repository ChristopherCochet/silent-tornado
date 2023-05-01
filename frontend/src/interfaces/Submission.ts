import { Answer } from "./Answer";

export interface Submission {
	id: number;
	quizId: number;
	email?: string;
	score?: number;
	answers: Answer[];
	submittedDate?: Date;
}
