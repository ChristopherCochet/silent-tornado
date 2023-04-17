import { Question } from "@/interfaces/Question";
import { useMutation } from "@tanstack/react-query";
import axios, { AxiosError } from "axios";

interface CreateQuestionInput {
	quizId: string;
}

export const useCreateQuestion = (input: CreateQuestionInput) => {
	const { quizId } = input;
	const { mutate, isLoading, error, isSuccess } = useMutation<
		Question,
		AxiosError,
		CreateQuestionInput
	>({
		mutationKey: ["createQuiz"],
		mutationFn: async () => {
			const response = await axios.post(
				`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/question`,
				{
					quizId,
				},
				{
					withCredentials: true,
				}
			);
			return response.data;
		},
	});

	const mutateError = error?.response?.data || error?.message;

	return {
		createQuestion: mutate,
		isLoading,
		error: mutateError,
		isSuccess,
	};
};
