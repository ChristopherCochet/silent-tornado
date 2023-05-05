import { Answer } from "./Answer";

export interface Submission {
	id: string;
	quizId: string;
	email?: string;
	score?: number;
	answers: Answer[];
	submittedDate?: Date;
}
