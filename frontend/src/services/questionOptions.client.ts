import { QuestionOption } from "@/interfaces/QuestionOption";
import clientSideFetch from "@/utils/clientSideFetch";

export const addQuestionOption = async (
  questionId: string
): Promise<QuestionOption> => {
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
};

export const updateQuestionOption = async (
  questionOptionId: string,
  data: Partial<QuestionOption>
): Promise<QuestionOption> => {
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
};

export const deleteQuestionOption = async (
  questionOptionId: string
): Promise<any> => {
  const response = await clientSideFetch({
    url: `/questionOption/${questionOptionId}`,
    options: {
      method: "DELETE",
      withCredentials: true,
    },
  });

  return response.data;
};

export const moveQuestionOptionToIndex = async (
  questionOptionId: string,
  position: number
): Promise<QuestionOption> => {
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
};
