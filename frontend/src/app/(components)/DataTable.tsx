"use client";

import { useNavigation } from "@/hooks";
import { Paper } from "@mui/material";
import { DataGrid, GridColDef } from "@mui/x-data-grid";

interface DataTableProps<T> {
	rows: T[];
	columns: GridColDef[];
}

function DataTable<T>(props: DataTableProps<T>) {
	const { rows, columns } = props;
	const router = useNavigation();

	return (
		<Paper
			sx={{
				height: 400,
				width: "100%",
			}}
		>
			<DataGrid
				rows={rows}
				columns={columns}
				onRowClick={(params, event) =>
					router.push(`/dashboard/quiz/${params.row.id}`)
				}
				rowSelection={false}
				sx={{
					// Add a bgcolor on row hover
					"& .MuiDataGrid-row:hover": {
						backgroundColor: "rgba(0, 0, 0, 0.04)",
						cursor: "pointer",
					},
					// Remove the default outline from cells on select
					"& .MuiDataGrid-cell:focus": {
						outline: "none",
					},
				}}
				autoPageSize
				pageSizeOptions={[5, 10, 25]}
			/>
		</Paper>
	);
}

export default DataTable;
