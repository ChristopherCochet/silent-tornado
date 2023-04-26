import { Answer } from "@/interfaces/Answer";
import mutateFetch from "@/utils/mutateFetch";

export const createAnswerForSubmission = async (data: Partial<Answer>) => {
	return mutateFetch(
		`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/answer`,
		{
			method: "POST",
			data,
		}
	);
};
