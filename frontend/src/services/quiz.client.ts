"use client";
import { Quiz } from "@/interfaces/Quiz";

export interface CreateQuizInput {
	title: string;
	introduction: string;
}

export interface UpdateQuizInput extends Partial<CreateQuizInput> {}

export const createQuiz = async (input: CreateQuizInput): Promise<Quiz> => {
	try {
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/quiz`,
			{
				method: "POST",
				credentials: "include",
				body: JSON.stringify(input),
				headers: {
					"Content-Type": "application/json",
				},
			}
		);

		return (await response.json()) as Quiz;
	} catch (error) {
		console.error(error);
		throw new Error("Error creating quiz");
	}
};

export const updateQuiz = async (
	quizId: string,
	data: UpdateQuizInput
): Promise<Quiz> => {
	try {
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/quiz/${quizId}`,
			{
				method: "PUT",
				credentials: "include",
				body: JSON.stringify(data),
				headers: {
					"Content-Type": "application/json",
				},
			}
		);

		return (await response.json()) as Quiz;
	} catch (error) {
		console.error(error);
		throw new Error("Error updating quiz");
	}
};

export const deleteQuiz = async (quizId: string): Promise<void> => {
	try {
		await fetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/quiz/${quizId}`,
			{
				method: "DELETE",
				credentials: "include",
			}
		);
	} catch (error) {
		console.error(error);
	}
};

export const uploadQuizBackground = async (
	quizId: string,
	formData: any
): Promise<Quiz> => {
	try {
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/quiz/${quizId}/background-image`,
			{
				body: formData,
				method: "POST",
				credentials: "include",
			}
		);
		return (await response.json()) as Quiz;
	} catch (error) {
		console.error(error);
		throw new Error("Error uploading quiz background");
	}
};

export const deleteQuizBackground = async (quizId: string): Promise<Quiz> => {
	try {
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/quiz/${quizId}/background-image`,
			{
				method: "DELETE",
				credentials: "include",
			}
		);
		return (await response.json()) as Quiz;
	} catch (error) {
		console.error(error);
		throw new Error("Error deleting quiz background");
	}
};
