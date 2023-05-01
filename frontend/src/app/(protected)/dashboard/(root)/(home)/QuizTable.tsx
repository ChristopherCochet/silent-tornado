"use client";
import DataTable from "@/app/(components)/DataTable";
import { useNavigation } from "@/hooks";
import { Quiz } from "@/interfaces/Quiz";
import { GridColDef } from "@mui/x-data-grid";

type Props = {
	quizzes: Quiz[];
};

const QuizTable = (props: Props) => {
	const { quizzes } = props;
	const router = useNavigation();

	const columns: GridColDef[] = [
		{ field: "id", headerName: "ID", width: 70 },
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
			onRowClick={(params, event) =>
				router.push(`/dashboard/quiz/${params.row.id}`)
			}
		/>
	);
};

export default QuizTable;
