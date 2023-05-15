import { Base } from "./Base";
import { Company } from "./Company";

export interface User extends Base {
	name: string;
	email: string;
	company: Company;
}
