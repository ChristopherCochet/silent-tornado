import { Company } from "@/interfaces/Company";
import protectedFetch from "@/utils/protectedFetch";

export const getCompany = async (): Promise<Company> => {
	return protectedFetch(
		`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/company`,
		{
			cache: "no-store",
		}
	);
};
