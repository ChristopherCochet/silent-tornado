"use client";

import { useNavigation } from "@/hooks";
import { Paper } from "@mui/material";
import { DataGrid, GridColDef, GridToolbar } from "@mui/x-data-grid";
import { NoRowsOverlay } from "./NoRowsOverlay";

interface DataTableProps<T> {
	title: string;
	rows: T[];
	columns: GridColDef[];
	showToolbar?: boolean;
}

function DataTable<T>(props: DataTableProps<T>) {
	const { title, rows, columns, showToolbar = false } = props;
	const router = useNavigation();

	return (
		<Paper
			sx={{
				height: 500,
				width: "100%",
			}}
		>
			<DataGrid
				rows={rows}
				columns={columns}
				onRowClick={(params, event) =>
					router.push(`/dashboard/${title}/${params.row.id}`)
				}
				rowSelection={false}
				autoPageSize
				pageSizeOptions={[5, 10, 25]}
				slots={{
					noRowsOverlay: NoRowsOverlay,
					toolbar: showToolbar ? GridToolbar : () => null,
				}}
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
			/>
		</Paper>
	);
}

export default DataTable;
