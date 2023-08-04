import { getQuizById } from "@/services/quiz";
import replacePlaceholders from "@/utils/replacePlaceholders";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import QuestionPage from "./QuestionPage";
import t from "./translations";

type Props = {
  params: {
    quizId: string;
    questionId: string;
  };
};

type MetadataProps = {
  params: { quizId: string; questionId: string };
  searchParams: { [key: string]: string | string[] | undefined };
};

export async function generateMetadata({
  params,
}: MetadataProps): Promise<Metadata> {
  const { quizId, questionId } = params;

  const quiz = await getQuizById(quizId);

  const questionIndex = (
    (quiz?.questions || []).findIndex(
      (question) => question.id === questionId
    ) + 1
  )?.toString();

  if (!quiz || !questionIndex) {
    notFound();
  }

  return {
    title:
      quiz?.title +
      " - " +
      replacePlaceholders(t.metadata.title, { questionIndex }),
  };
}
const Page = async (props: Props) => {
  const {
    params: { quizId, questionId },
  } = props;

  const quiz = await getQuizById(quizId);

  const question = (quiz?.questions || []).find(
    (question) => question.id === questionId
  );

  if (!quiz || !question) {
    notFound();
  }

  return <QuestionPage quiz={quiz} question={question} />;
};

export default Page;
