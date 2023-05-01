"use client";

import DataTable from "@/app/(components)/DataTable";
import { Submission } from "@/interfaces/Submission";
import { GridColDef } from "@mui/x-data-grid";

type Props = {
	submissions: Submission[];
};

const SubmissionsTable = (props: Props) => {
	const { submissions } = props;

	console.log(submissions);

	const columns: GridColDef<Submission>[] = [
		{ field: "id", headerName: "ID", width: 70 },
		{ field: "email", headerName: "Email", flex: 1 },
		{ field: "score", headerName: "Total score", flex: 1 },
	];

	return (
		<DataTable
			title="submissions"
			rows={submissions}
			columns={columns}
			showToolbar
		/>
	);
};

export default SubmissionsTable;
