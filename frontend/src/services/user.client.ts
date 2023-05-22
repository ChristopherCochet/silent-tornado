import { User } from "@/interfaces/User";

export const updateMe = async (userId: string, data: Partial<User>) => {
	try {
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/user/${userId}`,
			{
				method: "PUT",
				body: JSON.stringify(data),
				credentials: "include",
				headers: {
					"Content-Type": "application/json",
				},
			}
		);
		const user = (await response.json()) as User;
		return user;
	} catch (error) {
		console.error(error);
		throw new Error("Error updating user");
	}
};
