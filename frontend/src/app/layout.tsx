import { ReactNode } from "react";
import { mainFont } from "./(utils)/(styles)/fonts";
import Providers from "./(utils)/Providers";

export interface RootLayoutProps {
	children: ReactNode;
}

export default function RootLayout(props: RootLayoutProps) {
	const { children } = props;
	return (
		<html lang="en" className={mainFont.className}>
			<body>
				<Providers>{children}</Providers>
			</body>
		</html>
	);
}
