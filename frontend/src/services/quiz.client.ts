"use client";
import { Quiz } from "@/interfaces/Quiz";
import performMutation from "@/utils/performMutation";

export interface CreateQuizInput {
	title: string;
}

export const createQuiz = async (input: CreateQuizInput): Promise<Quiz> => {
	return performMutation(
		`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/quiz`,
		{
			data: input,
			method: "POST",
			credentials: "include",
		}
	);
};

export const uploadQuizBackground = async (
	quizId: string,
	formData: any
): Promise<any> => {
	return performMutation(
		`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/quiz/${quizId}/background-image`,
		{
			method: "POST",
			body: formData,
			credentials: "include",
			isFileUpload: true,
		}
	);
};

export const deleteQuizBackground = async (quizId: string): Promise<Quiz> => {
	return performMutation(
		`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/quiz/${quizId}/background-image`,
		{
			method: "DELETE",
			credentials: "include",
		}
	);
};
