import { Quiz } from "@/interfaces/Quiz";
import { getQuizBySlug } from "@/services/quiz";
import { ReactNode } from "react";
import Layout from "./Layout.client";

type Props = {
	children: ReactNode;
	params: any;
};

const LeadsLayout = async (props: Props) => {
	const { children, params } = props;

	const { slug } = params;

	const quiz: Quiz = await getQuizBySlug(slug);

	return <Layout quiz={quiz}>{children}</Layout>;
};

export default LeadsLayout;
