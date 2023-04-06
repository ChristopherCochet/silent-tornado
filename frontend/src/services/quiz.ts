import { Quiz } from "@/interfaces/Quiz";
import { useMutation } from "@tanstack/react-query";
import axios, { AxiosError } from "axios";

interface CreateQuizInput {
	title: string;
	description: string;
}

export const useCreateQuiz = () => {
	const { mutate, isLoading, error, isSuccess } = useMutation<
		Quiz,
		AxiosError,
		CreateQuizInput
	>({
		mutationKey: ["createQuiz"],
		mutationFn: async (data) => {
			const { title, description } = data;

			const response = await axios.post(
				`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/quiz`,
				{
					title,
					description,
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
		createQuiz: mutate,
		isLoading,
		error: mutateError,
		isSuccess,
	};
};
