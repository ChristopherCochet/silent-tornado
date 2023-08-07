import { getQuizBySlug } from "@/services/quiz";
import { Metadata } from "next";
import LeadsPage from "./LeadsPage";
import t from "./translations";

export const metadata: Metadata = {
  title: t.metadata.title,
};

const Page = async ({ params }) => {
  const { slug } = params;

  const quiz = await getQuizBySlug(slug);

  return <LeadsPage quiz={quiz} />;
};

export default Page;
