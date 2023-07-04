import { Cabin } from "next/font/google";

export const mainFont = Cabin({
	weight: ["400", "500", "700"],
	subsets: ["latin"],
	display: "swap",
	fallback: ["Helvetica", "Arial", "sans-serif"],
});
