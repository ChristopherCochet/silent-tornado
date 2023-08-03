import { getQuizById } from "@/services/quiz";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import QuizPage from "./QuizPage";
import t from "./translations";

export const metadata: Metadata = {
  title: t.metadata.title,
};

export default async function QuizHomePage({ params }) {
  const { quizId } = params;

  const quiz = await getQuizById(quizId);
  if (!quiz) {
    notFound();
  }

  return <QuizPage quiz={quiz} />;
}
