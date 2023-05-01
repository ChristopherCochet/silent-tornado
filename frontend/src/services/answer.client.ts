import { Answer } from "@/interfaces/Answer";
import mutateFetch from "@/utils/mutateFetch";

export const updateAnswer = async (data: Partial<Answer>) => {
	return mutateFetch(
		`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/answer/${data?.id}`,
		{
			method: "PUT",
			data,
		}
	);
};
