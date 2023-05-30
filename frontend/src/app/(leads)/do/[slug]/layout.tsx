import { getQuizBySlug } from "@/services/quiz";
import { ReactNode } from "react";
import LeadsLayout from "./LeadsLayout";

interface LeadsPageLayoutProps {
	children: ReactNode;
	params: any;
}

const LeadsPageLayout = async (props: LeadsPageLayoutProps) => {
	const { children, params } = props;

	const { slug } = params;

	const quiz = await getQuizBySlug(slug);

	return <LeadsLayout quiz={quiz}>{children}</LeadsLayout>;
};

export default LeadsPageLayout;
