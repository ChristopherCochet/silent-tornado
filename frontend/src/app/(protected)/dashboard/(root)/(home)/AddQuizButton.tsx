"use client";

import { CreateQuizFormDialog } from "@/app/(protected)/dashboard/(root)/(home)/CreateQuizFormDialog";
import Add from "@mui/icons-material/Add";
import Button, { type ButtonProps } from "@mui/material/Button";
import { useState } from "react";

type Props = ButtonProps & {};

const AddQuizButton = (props: Props) => {
  const { ...buttonProps } = props;

  const [formDialogOpen, setFormDialogOpen] = useState(false);

  return (
    <div>
      <Button
        startIcon={<Add />}
        variant="contained"
        onClick={() => setFormDialogOpen(true)}
        {...buttonProps}
      >
        Create new quiz
      </Button>
      <CreateQuizFormDialog
        open={formDialogOpen}
        onClose={() => setFormDialogOpen(false)}
      />
    </div>
  );
};

export default AddQuizButton;
