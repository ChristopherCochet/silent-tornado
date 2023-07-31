import { QuestionOption } from "@/interfaces/QuestionOption";
import clientSideFetch from "@/utils/clientSideFetch";

export const addQuestionOption = async (
  questionId: string
): Promise<QuestionOption> => {
  try {
    const response = await clientSideFetch({
      url: `/questionOption`,
      options: {
        method: "POST",
        data: JSON.stringify({ questionId }),
        withCredentials: true,
      },
    });
    const questionOption = (await response.data) as QuestionOption;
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
    const response = await clientSideFetch({
      url: `/questionOption/${questionOptionId}`,
      options: {
        method: "PUT",

        data: JSON.stringify(data),
        withCredentials: true,
      },
    });
    const questionOption = (await response.data) as QuestionOption;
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
    await clientSideFetch({
      url: `/questionOption/${questionOptionId}`,
      options: {
        method: "DELETE",
        withCredentials: true,
      },
    });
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
    const response = await clientSideFetch({
      url: `/questionOption/${questionOptionId}/moveToPosition`,
      options: {
        method: "PUT",

        data: JSON.stringify({ position }),
        withCredentials: true,
      },
    });
    const questionOption = (await response.data) as QuestionOption;
    return questionOption;
  } catch (error) {
    console.log(error);
    throw new Error("Error updating option");
  }
};
