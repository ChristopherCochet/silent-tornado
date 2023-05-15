import { Base } from "./Base";

export interface Answer extends Base {
	questionOptionId: string;
	questionId: string;
	submissionId: string;
}
