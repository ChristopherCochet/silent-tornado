import { getCompany } from "@/services/company";
import { Metadata } from "next";
import CompanySettings from "./CompanySettings";

export const metadata: Metadata = {
	title: "Company settings",
};

export default async function CompanyHomepage() {
	const company = await getCompany();

	return <CompanySettings company={company} />;
}
