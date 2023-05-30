"use client";
import { DataTableProps } from "@/app/(components)/(data-table)/DataTable";
import { ConfirmationDialog } from "@/app/(components)/ConfirmationDialog";
import { useNavigation } from "@/hooks/navigation";
import { Quiz } from "@/interfaces/Quiz";
import { deleteQuiz } from "@/services/quiz.client";
import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";
import Skeleton from "@mui/material/Skeleton";
import { GridColDef, GridRowParams } from "@mui/x-data-grid";

import dynamic from "next/dynamic";
import { useState, useTransition } from "react";

const DataTable = dynamic(
	() =>
		import("@/app/(components)/(data-table)/DataTable").then(
			(mod) => mod.default
		),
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

	const [deleteQuizDialogOpen, setDeleteQuizDialogOpen] = useState(false);
	const [isDeleting, setIsDeleting] = useState(false);
	const [isPending, startTransition] = useTransition();
	const [selectedRowID, setSelectedRowId] = useState<string | null>(null);

	const isMutating = isDeleting || isPending;

	const handleDelete = async () => {
		setIsDeleting(true);
		await deleteQuiz(selectedRowID!);
		setIsDeleting(false);
		startTransition(() => {
			router.refresh();
		});
		setDeleteQuizDialogOpen(false);
	};

	const columns: GridColDef<Quiz>[] = [
		{ field: "title", headerName: "Title", flex: 1 },
		{
			field: "questionsLen",
			headerName: "No of questions",
			flex: 1,
			valueGetter: (params) => (params.row.questions || []).length,
		},
		{
			field: "actions",
			headerName: "Actions",
			flex: 1,
			align: "right",
			headerAlign: "right",
			renderCell: (params) => {
				return (
					<>
						<IconButton
							size="small"
							aria-label="delete"
							onClick={(event) => {
								event.stopPropagation();
								setSelectedRowId(params.row.id);
								setDeleteQuizDialogOpen(true);
							}}
						>
							<DeleteIcon />
						</IconButton>
						<ConfirmationDialog
							title="Delete Quiz"
							message="Are you sure you want to delete this quiz?"
							open={deleteQuizDialogOpen}
							onCancel={() => setDeleteQuizDialogOpen(false)}
							onContinue={() => handleDelete()}
							careful
							waiting={isMutating}
						/>
					</>
				);
			},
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
