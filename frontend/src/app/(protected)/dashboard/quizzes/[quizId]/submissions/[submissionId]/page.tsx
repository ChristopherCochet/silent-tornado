import { getQuizById } from "@/services/quiz";
import { getSubmissionById } from "@/services/submission";
import { notFound } from "next/navigation";
import SubmissionContainer from "./SubmissionContainer";

export default async function SubmissionPage({
  params,
}: {
  params: {
    submissionId: string;
    quizId: string;
  };
}) {
  const { submissionId, quizId } = params;

  const [submission, quiz] = await Promise.all([
    getSubmissionById(submissionId),
    getQuizById(quizId),
  ]);

  if (!submission || !quiz) {
    notFound();
  }

  return <SubmissionContainer quiz={quiz} submission={submission} />;
}
