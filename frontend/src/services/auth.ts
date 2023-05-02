import { User } from "@/interfaces/User";
import protectedFetch from "@/utils/protectedFetch";

export const getMe = async (): Promise<User> => {
	return protectedFetch(`${process.env.BACKEND_URL_SERVER_SIDE}/me`, {
		next: {
			revalidate: 5 * 60,
		},
	});
};
