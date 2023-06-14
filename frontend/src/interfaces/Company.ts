import { Base } from "./Base";

export interface Company extends Base {
	name: string;
	website: string;
	logoUrl: string;
	stripeCustomerId: string;
	quizzes_cap: number;
	submissions_cap: number;
}
