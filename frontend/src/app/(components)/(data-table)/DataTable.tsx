"use client";

import Paper from "@mui/material/Paper";
import {
	DataGrid,
	DataGridProps,
	GridColDef,
	GridToolbar,
} from "@mui/x-data-grid";
import { NoRowsOverlay } from "./NoRowsOverlay";

export interface DataTableProps<T> extends DataGridProps {
	rows: T[];
	columns: GridColDef[];
	showToolbar?: boolean;
}

function DataTable<T>(props: DataTableProps<T>) {
	const { rows, columns, showToolbar = false, onRowClick, ...rest } = props;

	return (
		<Paper
			sx={{
				width: "100%",
				height: 500,
			}}
		>
			<DataGrid
				{...rest}
				rows={rows}
				columns={columns}
				onRowClick={onRowClick}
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
					"& .MuiDataGrid-cell:focus, .MuiDataGrid-cell:focus-within, .MuiDataGrid-cell:focus-visible":
						{
							outline: "none",
						},
				}}
			/>
		</Paper>
	);
}

export default DataTable;
