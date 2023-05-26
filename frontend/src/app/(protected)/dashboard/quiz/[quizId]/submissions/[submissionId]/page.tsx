import { getQuizById } from "@/services/quiz";
import { getSubmissionById } from "@/services/submission";
import { notFound } from "next/navigation";
import SubmissionContainer from "./SubmissionContainer";

export default async function SubmissionPage({ params }) {
	const { submissionId, quizId } = params;

	const submission = await getSubmissionById(submissionId);
	const quiz = await getQuizById(quizId);
	if (!submission || !quiz) {
		notFound();
	}

	return <SubmissionContainer quiz={quiz} submission={submission} />;
}
