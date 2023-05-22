import { Answer } from "@/interfaces/Answer";

export const updateAnswer = async (data: Partial<Answer>) => {
	try {
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/answer/${data?.id}`,
			{
				method: "PUT",
				body: JSON.stringify(data),
				headers: {
					"Content-Type": "application/json",
				},
			}
		);
		const answer = (await response.json()) as Answer;

		return answer;
	} catch (error) {
		console.error(error);
		throw new Error("Error updating answer");
	}
};
