import { getQuizById } from "@/services/quiz";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import QuizPage from "./QuizPage";

export const metadata: Metadata = {
  title: "Quiz Home",
};

export default async function QuizHomePage({ params }) {
  const { quizId } = params;

  const quiz = await getQuizById(quizId);
  if (!quiz) {
    notFound();
  }

  return <QuizPage quiz={quiz} />;
}
