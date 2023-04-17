import { Question } from "./Question";

export interface Quiz {
	id: number;
	title: string;
	slug: string;
	introduction?: string;
	showCompanyLogo: boolean;
	backgroundImageUrl?: string;
	mainColor: string;
	lowScoreText?: string;
	mediumScoreText?: string;
	highScoreText?: string;
	lowMediumCutoff: number;
	mediumHighCutoff: number;
	questions?: Question[];
}
