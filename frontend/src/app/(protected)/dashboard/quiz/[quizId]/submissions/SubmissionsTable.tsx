"use client";
import { DataTableProps } from "@/app/(components)/(data-table)/DataTable";
import { useNavigation } from "@/hooks/navigation";
import { Submission } from "@/interfaces/Submission";
import Skeleton from "@mui/material/Skeleton";
import { GridColDef, GridRowParams } from "@mui/x-data-grid";

import dynamic from "next/dynamic";

const DataTable = dynamic(
	() =>
		import("@/app/(components)/(data-table)/DataTable").then(
			(mod) => mod.default
		),
	{
		loading: () => <Skeleton variant="rounded" height={500} />,
	}
) as React.FC<DataTableProps<Submission>>;

type Props = {
	submissions: Submission[];
};

const SubmissionsTable = (props: Props) => {
	const { submissions } = props;
	const router = useNavigation();

	const quizId = router.params.quizId;

	const columns: GridColDef<Submission>[] = [
		{ field: "email", headerName: "Email", flex: 1 },
		{ field: "score", headerName: "Total score", flex: 1 },
	];

	return (
		<DataTable
			rows={submissions}
			columns={columns}
			showToolbar
			onRowClick={(params: GridRowParams<Submission>) =>
				router.push(
					`/dashboard/quiz/${quizId}/submissions/${params.row.id}`
				)
			}
		/>
	);
};

export default SubmissionsTable;
