import { Company } from "@/interfaces/Company";
import protectedFetch from "@/utils/protectedFetch";

export const getCompany = async (): Promise<Company | undefined> => {
	try {
		const response = await protectedFetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/company`,
			{
				cache: "no-store",
			}
		);
		const company = (await response.json()) as Company;
		return company;
	} catch (error) {
		console.error(error);
		return undefined;
	}
};
