"use client";

import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";

import { NoRowsOverlay } from "@/components/DataTable/NoRowsOverlay";

import {
  DataGrid,
  DataGridProps,
  GridColDef,
  GridToolbar,
} from "@mui/x-data-grid";

export interface DataTableProps<T> extends DataGridProps {
  rows: T[];
  columns: GridColDef[];
  showToolbar?: boolean;
  title?: string;
  footer?: React.ReactNode;
}

function DataTable<T>(props: DataTableProps<T>) {
  const {
    rows,
    columns,
    showToolbar = false,
    onRowClick,
    title,
    footer,
    ...rest
  } = props;

  return (
    <Card>
      {title && <CardHeader title={title} />}

      <CardContent
        sx={{
          ...(!title &&
            !footer && {
              p: 0,
            }),
        }}
      >
        <DataGrid
          {...rest}
          rows={rows}
          columns={columns}
          onRowClick={onRowClick}
          rowSelection={false}
          autoHeight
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
      </CardContent>

      {footer && <CardActions>{footer}</CardActions>}
    </Card>
  );
}

export default DataTable;
