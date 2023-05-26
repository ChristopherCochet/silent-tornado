import { getCompany } from "@/services/company";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import CompanySettings from "./CompanySettings";

export const metadata: Metadata = {
	title: "Company settings",
};

export default async function CompanyHomepage() {
	const company = await getCompany();

	if (!company) {
		notFound();
	}

	return <CompanySettings company={company} />;
}
