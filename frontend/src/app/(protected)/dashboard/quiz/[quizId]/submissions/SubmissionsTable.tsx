"use client";
import { DataTableProps } from "@/app/(components)/(data-table)/DataTable";
import { ConfirmationDialog } from "@/app/(components)/ConfirmationDialog";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { Submission } from "@/interfaces/Submission";
import { deleteSubmission } from "@/services/submission.client";
import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";
import Skeleton from "@mui/material/Skeleton";
import { GridColDef, GridRowParams } from "@mui/x-data-grid";
import { useMutation } from "@tanstack/react-query";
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
) as React.FC<DataTableProps<Submission>>;

type Props = {
  submissions: Submission[];
};

const SubmissionsTable = (props: Props) => {
  const { submissions } = props;
  const router = useNavigation();

  const quizId = router?.params?.quizId || "";

  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();
  const [isPending, startTransition] = useTransition();
  const [deleteSubmissionDialogOpen, setDeleteSubmissionDialogOpen] =
    useState(false);
  const [selectedRowID, setSelectedRowId] = useState<string | null>(null);

  const { mutate, isPending: isLoading } = useMutation({
    mutationFn: async (id: string) => {
      await deleteSubmission(id);
    },
    onSuccess: () => {
      startTransition(() => {
        router.refresh();
        showSuccessSnackbar("Submission succesfully deleted");
      });
    },
    onError: () => {
      showErrorSnackbar("There was an error deleting the submission");
    },
    onSettled: () => {
      setSelectedRowId(null);
      setDeleteSubmissionDialogOpen(false);
    },
  });

  const isMutating = isLoading || isPending;

  const handleDeleteSubmission = async () => {
    if (!selectedRowID) return;
    mutate(selectedRowID);
  };

  const columns: GridColDef<Submission>[] = [
    { field: "email", headerName: "Email", flex: 1 },

    {
      field: "score",
      headerName: "Score percentage",
      flex: 1,
      valueFormatter: (params) => {
        return params.value + "%";
      },
    },
    {
      field: "points",
      headerName: "Points",
      flex: 1,
    },
    {
      field: "tier",
      headerName: "Tier",
      flex: 1,
      valueFormatter: (params) => {
        const tier = params.value as string;
        return tier?.charAt(0).toUpperCase() + tier?.slice(1);
      },
    },
    {
      field: "submittedDate",
      headerName: "Submitted date",
      flex: 1,
      valueFormatter: (params) => {
        return new Date(params.value as string).toLocaleString();
      },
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
                setDeleteSubmissionDialogOpen(true);
              }}
            >
              <DeleteIcon />
            </IconButton>
            <ConfirmationDialog
              title="Delete submission"
              message="Are you sure you want to delete this submission?"
              open={deleteSubmissionDialogOpen}
              onCancel={() => setDeleteSubmissionDialogOpen(false)}
              onContinue={() => handleDeleteSubmission()}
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
      rows={submissions}
      columns={columns}
      showToolbar
      loading={isMutating}
      onRowClick={(params: GridRowParams<Submission>) =>
        router.push(`/dashboard/quiz/${quizId}/submissions/${params.row.id}`)
      }
    />
  );
};

export default SubmissionsTable;
