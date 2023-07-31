"use client";
import { Quiz } from "@/interfaces/Quiz";
import clientSideFetch from "@/utils/clientSideFetch";

export interface CreateQuizInput {
  title: string;
}

export interface UpdateQuizInput extends Partial<CreateQuizInput> {}

export const createQuiz = async (input: CreateQuizInput): Promise<Quiz> => {
  try {
    const response = await clientSideFetch({
      url: `/quiz`,
      options: {
        method: "POST",
        withCredentials: true,
        data: JSON.stringify(input),
      },
    });

    return (await response.data) as Quiz;
  } catch (error) {
    console.error(error);
    throw new Error("Error creating quiz");
  }
};

export const updateQuiz = async (
  quizId: string,
  data: UpdateQuizInput
): Promise<Quiz> => {
  try {
    const response = await clientSideFetch({
      url: `/quiz/${quizId}`,
      options: {
        method: "PUT",
        withCredentials: true,
        data: JSON.stringify(data),
      },
    });

    return (await response.data) as Quiz;
  } catch (error) {
    console.error(error);
    throw new Error("Error updating quiz");
  }
};

export const deleteQuiz = async (quizId: string): Promise<void> => {
  try {
    await clientSideFetch({
      url: `/quiz/${quizId}`,
      options: {
        method: "DELETE",
        withCredentials: true,
      },
    });
  } catch (error) {
    console.error(error);
  }
};

export const uploadQuizBackground = async (
  quizId: string,
  formData: any
): Promise<Quiz> => {
  try {
    const response = await clientSideFetch({
      url: `/quiz/${quizId}/background-image`,
      options: {
        data: formData,
        headers: {
          "Content-Type": "multipart/form-data",
        },
        method: "POST",
        withCredentials: true,
      },
    });
    return (await response.data) as Quiz;
  } catch (error) {
    console.error(error);
    throw new Error("Error uploading quiz background");
  }
};

export const deleteQuizBackground = async (quizId: string): Promise<Quiz> => {
  try {
    const response = await clientSideFetch({
      url: `/quiz/${quizId}/background-image`,
      options: {
        method: "DELETE",
        withCredentials: true,
      },
    });
    return (await response.data) as Quiz;
  } catch (error) {
    console.error(error);
    throw new Error("Error deleting quiz background");
  }
};
