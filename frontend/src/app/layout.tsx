import { ReactNode } from "react";
import { roboto } from "./(utils)/(styles)/fonts";
import Providers from "./(utils)/Providers";

export interface RootLayoutProps {
	children: ReactNode;
}

export default function RootLayout(props: RootLayoutProps) {
	const { children } = props;
	return (
		<html lang="en" className={roboto.className}>
			<body>
				<Providers>{children}</Providers>
			</body>
		</html>
	);
}
