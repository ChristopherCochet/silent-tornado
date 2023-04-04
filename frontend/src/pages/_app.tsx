import type { AppProps } from "next/app";
import {
	Hydrate,
	QueryClient,
	QueryClientProvider,
} from "@tanstack/react-query";
import { useState } from "react";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { AuthProvider } from "@/context";
import createEmotionCache from "@/utils/styles/createEmotionCache";
import { EmotionCache, ThemeProvider } from "@emotion/react";
import theme from "@/utils/styles/theme";
import { CssBaseline } from "@mui/material";

// We want to hide some features and tools in production so we look at the
// environment variable to determine if we are in development or production
const environment = process.env.NODE_ENV;

// Client-side cache, shared for the whole session of the user in the browser.
const clientSideEmotionCache = createEmotionCache();

export interface MyAppProps extends AppProps {
	emotionCache?: EmotionCache;
}

export default function App({
	Component,
	emotionCache = clientSideEmotionCache,
	pageProps,
}: MyAppProps) {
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
					<ThemeProvider theme={theme}>
						{/* CssBaseline kickstart an elegant, consistent, and simple baseline to build upon. */}
						<CssBaseline />
						<Component {...pageProps} />
					</ThemeProvider>
				</AuthProvider>
			</Hydrate>
			{environment === "development" && <ReactQueryDevtools />}
		</QueryClientProvider>
	);
}
