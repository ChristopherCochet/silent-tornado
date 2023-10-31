import { Base } from "./Base";
import { Company } from "./Company";
import { Quiz } from "./Quiz";

export enum Role {
  admin = "admin",
  user = "user",
}

export interface User extends Base {
  name: string;
  email: string;
  company: Company;
  quizzes: Quiz[];
  role: Role;
}
