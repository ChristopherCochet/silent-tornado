import { Base } from "./Base";

export interface Company extends Base {
	name: string;
	website: string;
	logoUrl: string;
	stripeCustomerId: string;
}
