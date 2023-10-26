"use client";

import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import { PageHeading } from "@/app/(components)/PageHeading";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { User } from "@/interfaces/User";
import { updateMe } from "@/services/user.client";
import ChevronLeft from "@mui/icons-material/ChevronLeft";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Stack from "@mui/material/Stack";
import { useMutation } from "@tanstack/react-query";
import Link from "next/link";
import { useTransition } from "react";
import t from "./translations";

type Props = {
  user: User;
};

const UserSettings = (props: Props) => {
  const { user } = props;

  const [_, startTransition] = useTransition();
  const router = useNavigation();
  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

  const { mutate } = useMutation({
    mutationFn: async (data: Partial<User>) => await updateMe(user.id, data),
    onSuccess: () => {
      startTransition(() => {
        router.refresh();
        showSuccessSnackbar(t.toast.success);
      });
    },
    onError: () => {
      showErrorSnackbar(t.toast.error);
    },
  });

  const defaultValues = {
    ...user,
  };

  const { control } = useAutosaveForm({
    defaultValues,
    onSave: (data) => mutate(data),
    mode: "onChange",
  });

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
          LinkComponent={Link}
          href="/dashboard"
        >
          {t.common.home}
        </Button>
      </Box>
      <Card>
        <CardHeader title={t.card.title} />
        <CardContent>
          <Stack spacing={2}>
            <TextFieldController
              fullWidth
              name="name"
              control={control}
              label={t.input.name.label}
              helperText={t.input.name.helperText}
            />
            <TextFieldController
              fullWidth
              name="email"
              control={control}
              label={t.input.email.label}
              disabled
              helperText={t.input.email.helperText}
            />
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  );
};

export default UserSettings;
