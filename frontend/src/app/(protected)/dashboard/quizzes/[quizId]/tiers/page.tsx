import { Metadata } from "next";
import { QuizTiersPage } from "./QuizTiersPage";

export const metadata: Metadata = {
  title: "Tiers",
};

const Page = async () => {
  return <QuizTiersPage />;
};

export default Page;
