import protectedFetch from "@/utils/protectedFetch";
import CompanySettings from "./CompanySettings";

const getCompany = async () => {
	const company = await protectedFetch(
		`${process.env.BACKEND_URL_SERVER_SIDE}/company`
	);

	return { company };
};

export default async function CompanyHomepage() {
	const { company } = await getCompany();

	return <CompanySettings company={company} />;
}
