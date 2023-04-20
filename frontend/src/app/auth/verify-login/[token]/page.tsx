import VerifyLogin from "./VerifyLogin";

export default async function VerifyToken({ params }) {
	const { token } = params;
	return <VerifyLogin token={token} />;
}
