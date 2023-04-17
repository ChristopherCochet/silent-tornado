import protectedFetch from "@/utils/protectedFetch";

export const getMe = async () => {
	const me = await protectedFetch(
		`${process.env.BACKEND_URL_SERVER_SIDE}/me`,
		{
			next: {
				revalidate: 5 * 60,
			},
		}
	);

	return { me };
};
