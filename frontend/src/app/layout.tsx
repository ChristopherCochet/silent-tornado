import { Roboto } from "next/font/google";
import { MuiSetup } from "./(utils)/(styles)/MuiSetup";

const roboto = Roboto({
	weight: ["300", "400", "500", "700"],
	subsets: ["latin"],
	display: "swap",
	fallback: ["Helvetica", "Arial", "sans-serif"],
});

export default function RootLayout({ children }) {
	return (
		<html lang="en" className={roboto.className}>
			<body>
				<MuiSetup>{children}</MuiSetup>
			</body>
		</html>
	);
}
