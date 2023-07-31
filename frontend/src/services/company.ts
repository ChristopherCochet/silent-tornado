import { Company } from "@/interfaces/Company";
import enhancedFetch from "@/utils/enhancedFetch";

export const getCompany = async (): Promise<Company | undefined> => {
  try {
    const response = await enhancedFetch({
      url: "/company",
      isProtected: true,
    });
    const company = (await response.data) as Company;
    return company;
  } catch (error) {
    console.error(error);
    return undefined;
  }
};
