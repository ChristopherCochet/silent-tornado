import { getCompany } from "@/services/company";
import { getAllQuizzes } from "@/services/quiz";
import { Metadata } from "next";
import { DashboardHome } from "./DashboardHome";
import t from "./translations";

export const metadata: Metadata = {
  title: t.metadata.title,
};

export default async function DashboardHomepage() {
  const quizzes = await getAllQuizzes();
  const company = await getCompany();
  const quizzesCap = company?.quizzesCap || 0;

  return <DashboardHome quizzes={quizzes} quizzesCap={quizzesCap} />;
}
