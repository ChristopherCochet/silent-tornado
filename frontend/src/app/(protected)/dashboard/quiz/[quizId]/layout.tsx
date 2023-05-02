import { getQuizById } from "@/services/quiz";
import Layout from "./Layout.client";

export default async function DashboardLayout({ children, params }) {
	const quiz = await getQuizById(params.quizId);
	return <Layout quiz={quiz}>{children}</Layout>;
}
