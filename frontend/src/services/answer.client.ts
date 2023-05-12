import { Answer } from "@/interfaces/Answer";
import performMutation from "@/utils/performMutation";

export const updateAnswer = async (data: Partial<Answer>) => {
	return performMutation(
		`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/answer/${data?.id}`,
		{
			method: "PUT",
			data,
		}
	);
};
