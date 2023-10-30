"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactNode, useState } from "react";
import SnackbarSetup from "./(snackbar)/SnackbarSetup";
import ThemeRegistry from "./(styles)/MuiSetup";

type Props = {
  children: ReactNode;
};

const Providers = (props: Props) => {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 2 * 1000,
          },
        },
      })
  );
  const { children } = props;
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeRegistry options={{ key: "mui" }}>
        <SnackbarSetup>{children}</SnackbarSetup>
      </ThemeRegistry>
    </QueryClientProvider>
  );
};

export default Providers;
