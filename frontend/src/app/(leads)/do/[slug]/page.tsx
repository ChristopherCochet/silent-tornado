import { getQuizBySlug } from "@/services/quiz";
import { Metadata } from "next";
import LeadsPage from "./LeadsPage";

export const metadata: Metadata = {
	title: "Do Quiz",
};

const Page = async ({ params }) => {
	const { slug } = params;

	const quiz = await getQuizBySlug(slug);

	return <LeadsPage quiz={quiz} />;
};

export default Page;
