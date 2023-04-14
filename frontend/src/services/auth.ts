import protectedFetch from "@/utils/protectedFetch";

export const getMe = async () => {
	const response = await protectedFetch(
		`${process.env.BACKEND_URL_SERVER_SIDE}/me`,
		{
			next: {
				revalidate: 5 * 60,
			},
		}
	);

	return { me: await response.json() };
};
