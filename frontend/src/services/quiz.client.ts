"use client";
import mutateFetch from "@/utils/mutateFetch";

export interface CreateQuizInput {
	title: string;
}

export const createQuiz = async (input: CreateQuizInput) => {
	return mutateFetch(
		`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/quiz`,
		{
			data: input,
			method: "POST",
			credentials: "include",
		}
	);
};
