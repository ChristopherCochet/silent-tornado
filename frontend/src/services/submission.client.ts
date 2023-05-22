"use client";
import { Submission } from "@/interfaces/Submission";

export const createSubmissionForQuiz = async (
	quizId: string
): Promise<Submission | null> => {
	try {
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/submission`,
			{
				method: "POST",
				body: JSON.stringify({
					quizId,
				}),
				headers: {
					"Content-Type": "application/json",
				},
			}
		);
		const submission = (await response.json()) as Submission;
		return submission;
	} catch (error) {
		console.error(error);
		throw new Error("Error creating submission");
	}
};

export const getSubmissionById = async (
	submissionId: string
): Promise<Submission | null> => {
	try {
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/submission/${submissionId}`,
			{ next: { revalidate: 10 } }
		);
		const submission = (await response.json()) as Submission;
		return submission;
	} catch (error) {
		console.error(error);
		throw new Error("Error getting submission");
	}
};

export const submitQuiz = async (
	submissionId: string,
	data: Partial<Submission>
): Promise<Submission | null> => {
	try {
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/submission/${submissionId}`,
			{
				body: JSON.stringify(data),
				method: "PUT",
				headers: {
					"Content-Type": "application/json",
				},
			}
		);
		const submission = (await response.json()) as Submission;
		return submission;
	} catch (error) {
		console.error(error);
		throw new Error("Error submitting quiz");
	}
};
