"use client";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";

import { DataTableProps } from "@/app/(components)/(data-table)/DataTable";
import {
  Permission,
  getPermission,
} from "@/app/(utils)/(authorization)/Permission";
import { User } from "@/interfaces/User";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import MailIcon from "@mui/icons-material/Mail";
import Skeleton from "@mui/material/Skeleton";
import dynamic from "next/dynamic";
import { useState } from "react";
import { InviteCompanyUserDialog } from "./InviteCompanyUser";

const DataTable = dynamic(
  () =>
    import("@/app/(components)/(data-table)/DataTable").then(
      (mod) => mod.default
    ),
  {
    loading: () => <Skeleton variant="rounded" height={500} />,
  }
) as React.FC<DataTableProps<User>>;

type Props = {
  users: User[];
  me: User;
};

const CompanyUsersTable = (props: Props) => {
  const { users, me } = props;

  const hasPermission = getPermission(me, [Permission.inviteUser]);

  const [inviteDialogOpen, setInviteDialogOpen] = useState(false);

  return (
    <Stack
      spacing={1}
      sx={{
        pb: 4,
      }}
    >
      <DataTable
        title="Company users"
        rows={users}
        showToolbar
        columns={[
          {
            field: "name",
            headerName: "Name",
            flex: 1,
            renderCell: (params) => {
              const name = params.value as string;
              return name ? name : <Box>N/A</Box>;
            },
          },
          { field: "email", headerName: "Email", flex: 1 },
          {
            field: "role",
            headerName: "Role",
            flex: 1,
            valueGetter: (params) => params.row.role,
            valueFormatter: (params) => {
              const role = params.value as string;
              return role.charAt(0).toUpperCase() + role.slice(1);
            },
          },
          {
            field: "active",
            headerName: "Active",
            flex: 1,
            renderCell: (params) => {
              const active = params.value as boolean;
              return active ? (
                <CheckIcon fontSize="small" color="success" />
              ) : (
                <CloseIcon fontSize="small" color="error" />
              );
            },
          },
        ]}
        footer={
          hasPermission ? (
            <Box
              sx={{
                display: "flex",
                width: "100%",
                justifyContent: "flex-end",
                py: 1,
              }}
            >
              <Button
                variant="contained"
                startIcon={<MailIcon />}
                onClick={() => setInviteDialogOpen(true)}
              >
                Invite new user
              </Button>
              <InviteCompanyUserDialog
                open={inviteDialogOpen}
                onClose={() => setInviteDialogOpen(false)}
              />
            </Box>
          ) : null
        }
      />
    </Stack>
  );
};

export default CompanyUsersTable;
