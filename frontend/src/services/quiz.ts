import { Quiz } from "@/interfaces/Quiz";
import serverSideFetch from "@/utils/serverSideFetch";
import { cache } from "react";

export const getQuizById = cache(
  async (quizId: string): Promise<Quiz | undefined> => {
    try {
      const response = await serverSideFetch({
        url: `/quiz/${quizId}`,
        isProtected: true,
      });
      const quiz = (await response.data) as Quiz;
      return quiz;
    } catch (error) {
      console.error(error);
      return undefined;
    }
  }
);

export const getQuizBySlug = cache(async (slug: string): Promise<Quiz> => {
  try {
    const response = await serverSideFetch({ url: `/quiz/slug/${slug}` });
    const quiz = (await response.data) as Quiz;
    return quiz;
  } catch (error) {
    console.error(error);
    throw new Error("Error fetching quiz");
  }
});

export const getAllQuizzes = cache(async (): Promise<Quiz[]> => {
  try {
    const response = await serverSideFetch({
      url: "/quiz",
      isProtected: true,
    });
    const quizzes = (await response.data) as Quiz[];
    return quizzes || [];
  } catch (error) {
    console.error(error);
    throw new Error("Error fetching quizzes");
  }
});
