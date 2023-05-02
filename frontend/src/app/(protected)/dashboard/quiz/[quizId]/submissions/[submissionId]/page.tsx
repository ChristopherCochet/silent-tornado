import { getQuizById } from "@/services/quiz";
import { getSubmissionById } from "@/services/submission";
import SubmissionContainer from "./SubmissionContainer";

export default async function SubmissionPage({ params }) {
	const { submissionId, quizId } = params;

	const submission = await getSubmissionById(submissionId);
	const quiz = await getQuizById(quizId);

	return <SubmissionContainer quiz={quiz} submission={submission} />;
}
