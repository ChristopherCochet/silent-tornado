import { Base } from "./Base";
import { Question } from "./Question";

export interface Quiz extends Base {
  title: string;
  slug: string;
  introduction?: string;
  showCompanyLogo: boolean;
  companyLogoUrl?: string;
  backgroundImageUrl?: string;
  mainColor: string;
  lowScoreText?: string;
  mediumScoreText?: string;
  highScoreText?: string;
  lowMediumCutoff: number;
  mediumHighCutoff: number;
  questions?: Question[];
}
