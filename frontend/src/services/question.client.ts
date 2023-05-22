import { Question } from "@/interfaces/Question";

interface addQuestionOptions {
	quizId: string;
	text: string;
}

export const addQuestion = async (
	data: addQuestionOptions
): Promise<Question> => {
	try {
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/question`,
			{
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(data),
				credentials: "include",
			}
		);
		const question = (await response.json()) as Question;
		return question;
	} catch (error) {
		console.log(error);
		throw new Error("Error creating question");
	}
};

export const updateQuestion = async (
	questionId: string,
	data: Partial<Question>
): Promise<Question> => {
	try {
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/question/${questionId}`,
			{
				method: "PUT",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(data),
				credentials: "include",
			}
		);
		const question = (await response.json()) as Question;
		return question;
	} catch (error) {
		console.log(error);
		throw new Error("Error updating question");
	}
};
