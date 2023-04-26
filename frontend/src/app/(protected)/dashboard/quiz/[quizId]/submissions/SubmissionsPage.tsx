"use client";

import { Submission } from "@/interfaces/Submission";
import SubmissionsTable from "./SubmissionsTable";

type Props = {
	submissions: Submission[];
};

const SubmissionsPage = (props: Props) => {
	const { submissions } = props;

	return <SubmissionsTable submissions={submissions} />;
};

export default SubmissionsPage;
