"use client";
import { PageHeading } from "@/app/(components)/PageHeading";
import ChevronLeft from "@mui/icons-material/ChevronLeft";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Link from "next/link";

import DataTable from "@/app/(components)/(data-table)/DataTable";
import { User } from "@/interfaces/User";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import MailIcon from "@mui/icons-material/Mail";
import { useState } from "react";
import { InviteCompanyUserDialog } from "./InviteCompanyUser";
import t from "./translations";

type Props = {
  users: User[];
};

const CompanyUsers = (props: Props) => {
  const { users } = props;

  const [inviteDialogOpen, setInviteDialogOpen] = useState(false);

  return (
    <Stack spacing={1}>
      <PageHeading
        title={t.heading.title}
        description={t.heading.description}
      />
      <Box>
        <Button
          startIcon={<ChevronLeft />}
          color="inherit"
          href="/"
          LinkComponent={Link}
        >
          {t.common.home}
        </Button>
      </Box>

      <DataTable
        rows={users}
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
      />
      <Box display="flex" justifyContent="flex-end">
        <Button
          variant="contained"
          size="large"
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
    </Stack>
  );
};

export default CompanyUsers;
