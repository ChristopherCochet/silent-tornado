"use client";
import { DataTableProps } from "@/app/(components)/DataTable";
import { useNavigation } from "@/hooks";
import { Quiz } from "@/interfaces/Quiz";
import Skeleton from "@mui/material/Skeleton";
import { GridColDef, GridRowParams } from "@mui/x-data-grid";

import dynamic from "next/dynamic";

const DataTable = dynamic(
	() => import("@/app/(components)/DataTable").then((mod) => mod.default),
	{
		loading: () => <Skeleton variant="rounded" height={500} />,
	}
) as React.FC<DataTableProps<Quiz>>;

type Props = {
	quizzes: Quiz[];
};

const QuizTable = (props: Props) => {
	const { quizzes } = props;
	const router = useNavigation();

	const columns: GridColDef<Quiz>[] = [
		{ field: "title", headerName: "Title", flex: 1 },
		{
			field: "questionsLen",
			headerName: "No of questions",
			flex: 1,
			valueGetter: (params) => (params.row.questions || []).length,
		},
	];

	return (
		<DataTable
			rows={quizzes}
			columns={columns}
			showToolbar
			onRowClick={(params: GridRowParams<Quiz>) =>
				router.push(`/dashboard/quiz/${params.row.id}`)
			}
		/>
	);
};

export default QuizTable;
