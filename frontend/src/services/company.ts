import { Company } from "@/interfaces/Company";
import protectedFetch from "@/utils/protectedFetch";

export const getCompany = async (): Promise<Company> => {
	return protectedFetch(`${process.env.BACKEND_URL_SERVER_SIDE}/company`, {
		next: {
			revalidate: 60,
		},
	});
};
