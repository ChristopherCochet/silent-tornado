import { getMe } from "@/services/auth";
import { getQuizById } from "@/services/quiz";
import { notFound, redirect } from "next/navigation";
import QuizLayout from "./(layout)/QuizLayout";

export default async function DashboardQuizLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: {
    quizId: string;
  };
}) {
  const [me, quiz] = await Promise.all([getMe(), getQuizById(params.quizId)]);

  if (!me) {
    redirect("/auth/login");
  }

  if (!quiz) {
    notFound();
  }

  return (
    <QuizLayout quiz={quiz} me={me}>
      {children}
    </QuizLayout>
  );
}
