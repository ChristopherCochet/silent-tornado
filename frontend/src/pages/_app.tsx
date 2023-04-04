import type { AppProps } from "next/app";
import {
	Hydrate,
	QueryClient,
	QueryClientProvider,
} from "@tanstack/react-query";
import { useState } from "react";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { AuthProvider } from "@/context";

// We want to hide some features and tools in production so we look at the
// environment variable to determine if we are in development or production
const environment = process.env.NODE_ENV;

export default function App({ Component, pageProps }: AppProps) {
	const [queryClient] = useState(
		() =>
			new QueryClient({
				defaultOptions: {
					queries: {
						refetchOnWindowFocus: false,
						// For the time being we want to disable retries
						// because we don't have a good way to handle
						// errors in the UI yet
						retry: false,
					},
				},
			})
	);

	return (
		<QueryClientProvider client={queryClient}>
			<Hydrate state={pageProps.dehydratedState}>
				<AuthProvider>
					<Component {...pageProps} />
				</AuthProvider>
			</Hydrate>
			{environment === "development" && <ReactQueryDevtools />}
		</QueryClientProvider>
	);
}
