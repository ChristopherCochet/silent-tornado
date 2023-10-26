import { Company } from "@/interfaces/Company";
import serverSideFetch from "@/utils/serverSideFetch";
import { cache } from "react";

export const getCompany = cache(async (): Promise<Company | undefined> => {
  try {
    const response = await serverSideFetch({
      url: "/company",
      isProtected: true,
    });
    const company = (await response.data) as Company;
    return company;
  } catch (error) {
    console.error(error);
    return undefined;
  }
});
