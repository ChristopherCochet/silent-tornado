import { getMe } from "@/services/auth";
import { getQuizById } from "@/services/quiz";
import { notFound } from "next/navigation";
import QuizLayout from "./(layout)/QuizLayout";

export default async function DashboardQuizLayout({ children, params }) {
  const me = await getMe();
  const quiz = await getQuizById(params.quizId);
  if (!quiz) {
    notFound();
  }

  return (
    <QuizLayout quiz={quiz} me={me}>
      {children}
    </QuizLayout>
  );
}
