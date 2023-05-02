import { getCompany } from "@/services/company";
import CompanySettings from "./CompanySettings";

export default async function CompanyHomepage() {
	const company = await getCompany();

	return <CompanySettings company={company} />;
}
