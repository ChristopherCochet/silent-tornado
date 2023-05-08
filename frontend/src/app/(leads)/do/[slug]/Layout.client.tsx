"use client";

import { Quiz } from "@/interfaces/Quiz";
import Container from "@mui/material/Container";
import { ReactNode } from "react";

type Props = {
	children: ReactNode;
	quiz: Quiz;
};

const Layout = (props: Props) => {
	const { children } = props;

	return <Container sx={{ my: 4 }}>{children}</Container>;
};

export default Layout;
