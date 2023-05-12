import { Question } from "@/interfaces/Question";
import mutateFetch from "@/utils/mutateFetch";

interface addQuestionOptions {
	quizId: string;
	text: string;
}

export const addQuestion = async (
	data: addQuestionOptions
): Promise<Question> => {
	return mutateFetch(
		`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/question`,
		{
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			data,
			credentials: "include",
		}
	);
};
