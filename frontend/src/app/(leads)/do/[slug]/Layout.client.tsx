"use client";

import { Quiz } from "@/interfaces/Quiz";
import Container from "@mui/material/Container";
import useMediaQuery from "@mui/material/useMediaQuery";
import Image from "next/image";
import { ReactNode } from "react";

type Props = {
	children: ReactNode;
	quiz: Quiz;
};

const Layout = (props: Props) => {
	const { children, quiz } = props;

	const match = useMediaQuery("(min-width: 600px)");

	return (
		<>
			{match && quiz?.backgroundImageUrl && (
				<Image
					src={quiz?.backgroundImageUrl}
					fill
					style={{
						objectFit: "cover",
						zIndex: -1,
					}}
					alt="Background image"
					quality={70}
				/>
			)}
			<Container sx={{ my: 4 }}>{children}</Container>;
		</>
	);
};

export default Layout;
