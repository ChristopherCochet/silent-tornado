import { Quiz } from "@/interfaces/Quiz";
import enhancedFetch from "@/utils/enhancedFetch";

export const getQuizById = async (
  quizId: string
): Promise<Quiz | undefined> => {
  try {
    const response = await enhancedFetch({
      url: `/quiz/${quizId}`,
      isProtected: true,
    });
    const quiz = (await response.data) as Quiz;
    return quiz;
  } catch (error) {
    console.error(error);
    return undefined;
  }
};

export const getQuizBySlug = async (slug: string): Promise<Quiz> => {
  try {
    const response = await fetch(`/quiz/slug/${slug}`, {
      next: { revalidate: 10 },
    });
    const quiz = (await response.json()) as Quiz;
    return quiz;
  } catch (error) {
    console.error(error);
    throw new Error("Error fetching quiz");
  }
};

export const getAllQuizzes = async (): Promise<Quiz[]> => {
  try {
    const response = await enhancedFetch({
      url: "/quiz",
      isProtected: true,
    });
    const quizzes = (await response.data) as Quiz[];
    return quizzes || [];
  } catch (error) {
    console.error(error);
    throw new Error("Error fetching quizzes");
  }
};
