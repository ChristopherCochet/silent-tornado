"use client";

import { PageHeading } from "@/app/(components)/PageHeading";
import { Submission } from "@/interfaces/Submission";
import Stack from "@mui/material/Stack";
import SubmissionsTable from "./SubmissionsTable";

type Props = {
	submissions: Submission[];
};

const SubmissionsPage = (props: Props) => {
	const { submissions } = props;

	return (
		<Stack spacing={1}>
			<PageHeading
				title="Submissions"
				description="The submissions of the users for the quiz is displayed here."
			/>
			<SubmissionsTable submissions={submissions} />;
		</Stack>
	);
};

export default SubmissionsPage;
