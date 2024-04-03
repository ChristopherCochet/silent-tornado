import { Metadata } from "next";
import QuizPage from "./QuizPage";
import t from "./translations";

export const metadata: Metadata = {
  title: t.metadata.title,
};

export default async function QuizHomePage() {
  return <QuizPage />;
}
