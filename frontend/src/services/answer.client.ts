import { Answer } from "@/interfaces/Answer";
import clientSideFetch from "@/utils/clientSideFetch";

export const updateAnswer = async (data: Partial<Answer>) => {
  const response = await clientSideFetch({
    url: `/answer/${data?.id}`,
    options: {
      method: "PUT",
      data: JSON.stringify(data),
    },
  });
  const answer = (await response.data) as Answer;

  return answer;
};
