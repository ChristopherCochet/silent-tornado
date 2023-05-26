import { User } from "@/interfaces/User";
import protectedFetch from "@/utils/protectedFetch";

export const getMe = async (): Promise<User | undefined> => {
	try {
		const response = await protectedFetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/me`,
			{
				next: {
					revalidate: 5,
				},
			}
		);
		const user = (await response.json()) as User;
		return user;
	} catch (error) {
		console.error(error);
		return undefined;
	}
};
