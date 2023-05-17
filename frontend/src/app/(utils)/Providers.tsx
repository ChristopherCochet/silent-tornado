"use client";

import { ReactNode } from "react";
import SnackbarSetup from "./(snackbar)/SnackbarSetup";
import { MuiSetup } from "./(styles)/MuiSetup";

type Props = {
	children: ReactNode;
};

const Providers = (props: Props) => {
	const { children } = props;
	return (
		<MuiSetup>
			<SnackbarSetup>{children}</SnackbarSetup>
		</MuiSetup>
	);
};

export default Providers;
