"use client";
import DataTable from "@/app/(components)/DataTable";
import { Quiz } from "@/interfaces/Quiz";
import { GridColDef } from "@mui/x-data-grid";

type Props = {
	quizzes: Quiz[];
};

const QuizTable = (props: Props) => {
	const { quizzes } = props;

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
		<DataTable title="quiz" rows={quizzes} columns={columns} showToolbar />
	);
};

export default QuizTable;
