"use client";

import { SnackbarProvider } from "notistack";
import { ReactNode } from "react";
import { MuiSetup } from "./(styles)/MuiSetup";

type Props = {
	children: ReactNode;
};

const Providers = (props: Props) => {
	const { children } = props;
	return (
		// @ts-ignore
		<SnackbarProvider maxSnack={3}>
			<MuiSetup>{children}</MuiSetup>
		</SnackbarProvider>
	);
};

export default Providers;
