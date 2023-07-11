import { getMe } from "@/services/auth";
import { getQuizById } from "@/services/quiz";
import { notFound } from "next/navigation";
import QuizLayout from "./(layout)/QuizLayout";

export default async function DashboardLayout({ children, params }) {
  const quiz = await getQuizById(params.quizId);
  const me = await getMe();
  if (!quiz) {
    notFound();
  }

  return (
    <QuizLayout quiz={quiz} me={me}>
      {children}
    </QuizLayout>
  );
}
