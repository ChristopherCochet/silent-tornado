import { Question } from "@/interfaces/Question";
import { useMutation } from "@tanstack/react-query";
import axios, { AxiosError } from "axios";

export const useCreateQuestion = (quizId: number) => {
	const { mutate, isLoading, error, isSuccess } = useMutation<
		Question,
		AxiosError
	>({
		mutationKey: ["createQuiz"],
		mutationFn: async () => {
			const response = await axios.post(
				`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/question`,
				{
					quiz_id: quizId,
					text: "New Question",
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
