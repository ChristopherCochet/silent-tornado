import { Question } from "@/interfaces/Question";
import clientSideFetch from "@/utils/clientSideFetch";

interface addQuestionOptions {
  quizId: string;
}

export const addQuestion = async (
  data: addQuestionOptions
): Promise<Question> => {
  try {
    const response = await clientSideFetch({
      url: `/question`,
      options: {
        method: "POST",
        data: JSON.stringify(data),
        withCredentials: true,
      },
    });
    const question = (await response.data) as Question;
    return question;
  } catch (error) {
    console.log(error);
    throw new Error("Error creating question");
  }
};

export const updateQuestion = async (
  questionId: string,
  data: Partial<Question>
): Promise<Question> => {
  try {
    const response = await clientSideFetch({
      url: `/question/${questionId}`,
      options: {
        method: "PUT",
        data: JSON.stringify(data),
        withCredentials: true,
      },
    });
    const question = (await response.data) as Question;
    return question;
  } catch (error) {
    console.log(error);
    throw new Error("Error updating question");
  }
};

export const deleteQuestion = async (questionId: string): Promise<Question> => {
  try {
    const response = await clientSideFetch({
      url: `/question/${questionId}`,
      options: {
        method: "DELETE",
        withCredentials: true,
      },
    });
    const question = (await response.data) as Question;
    return question;
  } catch (error) {
    console.log(error);
    throw new Error("Error creating question");
  }
};
