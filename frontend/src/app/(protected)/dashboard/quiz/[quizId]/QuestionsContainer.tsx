"use client";

import { Stack } from "@mui/material";
import { ReactNode } from "react";

type Props = {
	children: ReactNode;
};

const QuestionsContainer = (props: Props) => {
	const { children } = props;

	return <Stack spacing={2}>{children}</Stack>;
};

export default QuestionsContainer;
