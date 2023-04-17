import { Company } from "./Company";

export interface User {
	id: number;
	name: string;
	email: string;
	company: Company;
}
