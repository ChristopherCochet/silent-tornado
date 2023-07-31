import { QuestionOption } from "@/interfaces/QuestionOption";

export const addQuestionOption = async (
  questionId: string
): Promise<QuestionOption> => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/questionOption`,
      {
        method: "POST",
        body: JSON.stringify({ questionId }),
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        credentials: "include",
      }
    );
    const questionOption = (await response.json()) as QuestionOption;
    return questionOption;
  } catch (error) {
    console.log(error);
    throw new Error("Error creating option");
  }
};

export const updateQuestionOption = async (
  questionOptionId: string,
  data: Partial<QuestionOption>
): Promise<QuestionOption> => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/questionOption/${questionOptionId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
        credentials: "include",
      }
    );
    const questionOption = (await response.json()) as QuestionOption;
    return questionOption;
  } catch (error) {
    console.log(error);
    throw new Error("Error updating option");
  }
};

export const deleteQuestionOption = async (
  questionOptionId: string
): Promise<void> => {
  try {
    await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/questionOption/${questionOptionId}`,
      {
        method: "DELETE",
        credentials: "include",
      }
    );
  } catch (error) {
    console.log(error);
    throw new Error("Error deleting option");
  }
};

export const moveQuestionOptionToIndex = async (
  questionOptionId: string,
  position: number
): Promise<QuestionOption> => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/questionOption/${questionOptionId}/moveToPosition`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ position }),
        credentials: "include",
      }
    );
    const questionOption = (await response.json()) as QuestionOption;
    return questionOption;
  } catch (error) {
    console.log(error);
    throw new Error("Error updating option");
  }
};
