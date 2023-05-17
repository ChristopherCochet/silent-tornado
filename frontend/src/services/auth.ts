import { User } from "@/interfaces/User";
import protectedFetch from "@/utils/protectedFetch";

export const getMe = async (): Promise<User> => {
	return protectedFetch(
		`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/me`,
		{
			next: {
				revalidate: 10,
			},
		}
	);
};
