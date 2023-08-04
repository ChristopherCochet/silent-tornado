import { Quiz } from "@/interfaces/Quiz";
import { getQuizById } from "@/services/quiz";
import QuizWrapper from "./QuizWrapper";

type Props = {
  children: React.ReactNode;
  params: { quizId: string };
};

const Layout = async (props: Props) => {
  const {
    children,
    params: { quizId },
  } = props;

  const quiz = (await getQuizById(quizId)) as Quiz;

  return <QuizWrapper quiz={quiz}>{children}</QuizWrapper>;
};

export default Layout;
