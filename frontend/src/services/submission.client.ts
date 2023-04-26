"use client";
import { Submission } from "@/interfaces/Submission";
import customFetch from "@/utils/customFetch";
import mutateFetch from "@/utils/mutateFetch";

export const createSubmissionForQuiz = async (
	quizId: number
): Promise<Submission> => {
	return mutateFetch(
		`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/submission`,
		{
			method: "POST",
			data: {
				quiz_id: quizId,
			},
		}
	);
};

export const getSubmissionById = async (
	submissionId: string
): Promise<Submission> => {
	return customFetch(
		`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/submission/id/${submissionId}`
	);
};
