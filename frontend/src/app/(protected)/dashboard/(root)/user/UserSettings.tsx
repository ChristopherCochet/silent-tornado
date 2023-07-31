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
import { useTransition } from "react";

type Props = {
  user: User;
};

const UserSettings = (props: Props) => {
  const { user } = props;

  const [isPending, startTransition] = useTransition();
  const router = useNavigation();
  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

  const { mutate } = useMutation({
    mutationFn: async (data: Partial<User>) => await updateMe(user.id, data),
    onSuccess: () => {
      startTransition(() => {
        router.refresh();
        showSuccessSnackbar("User updated successfully");
      });
    },
    onError: () => {
      showErrorSnackbar("Something went wrong, please try again later");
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
        title="User settings"
        description="Update your personal details here.
					Note that you cannot change your email address."
      />
      <Box>
        <Button
          startIcon={<ChevronLeft />}
          color="inherit"
          onClick={() => router.push("/dashboard")}
        >
          Home
        </Button>
      </Box>
      <Card>
        <CardHeader title="Personal details" />
        <CardContent>
          <Stack spacing={2}>
            <TextFieldController
              fullWidth
              name="name"
              control={control}
              label="Full name"
              helperText="Your full name"
            />
            <TextFieldController
              fullWidth
              name="email"
              control={control}
              label="Email"
              disabled
              helperText="Your email address"
            />
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  );
};

export default UserSettings;
