"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryStreamedHydration } from "@tanstack/react-query-next-experimental";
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
      <ReactQueryStreamedHydration>
        <ThemeRegistry options={{ key: "mui" }}>
          <SnackbarSetup>{children}</SnackbarSetup>
        </ThemeRegistry>
      </ReactQueryStreamedHydration>
    </QueryClientProvider>
  );
};

export default Providers;
