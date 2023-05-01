"use client";

import DataTable from "@/app/(components)/DataTable";
import { useNavigation } from "@/hooks";
import { Submission } from "@/interfaces/Submission";
import { GridColDef } from "@mui/x-data-grid";

type Props = {
	submissions: Submission[];
};

const SubmissionsTable = (props: Props) => {
	const { submissions } = props;
	const router = useNavigation();

	const quizId = router.params.quizId;

	const columns: GridColDef<Submission>[] = [
		{ field: "id", headerName: "ID", width: 70 },
		{ field: "email", headerName: "Email", flex: 1 },
		{ field: "score", headerName: "Total score", flex: 1 },
	];

	return (
		<DataTable
			rows={submissions}
			columns={columns}
			showToolbar
			onRowClick={(params, event) =>
				router.push(
					`/dashboard/quiz/${quizId}/submissions/${params.row.id}`
				)
			}
		/>
	);
};

export default SubmissionsTable;
