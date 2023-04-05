import { Choice } from "./Choice";

export interface Question {
	id: number;
	title: string;
	choices: Choice[];
}
