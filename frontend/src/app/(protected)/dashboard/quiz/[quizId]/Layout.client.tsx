"use client";

import DrawerLayout, { SidebarOption } from "@/app/(components)/DrawerLayout";
import { Quiz } from "@/interfaces/Quiz";
import {
	Quiz as QuestionsIcon,
	Settings as SettingsIcon,
	Assessment as SubmissionIcon,
	FormatListNumbered as TierIcon,
} from "@mui/icons-material";
import QuizIcon from "@mui/icons-material/Quiz";
import { Avatar, Stack, Typography } from "@mui/material";
import { ReactNode } from "react";

interface Props {
	children: ReactNode;
	quiz: Quiz;
}

const Layout = (props: Props) => {
	const { children, quiz } = props;

	const urlPrefix = `/dashboard/quiz/${quiz.id}`;

	const options: SidebarOption[] = [
		{
			title: "Questions",
			url: urlPrefix,
			icon: <QuestionsIcon />,
		},
		{
			title: "Tiers",
			url: `${urlPrefix}/tiers`,
			icon: <TierIcon />,
		},
		{
			title: "Submissions",
			url: `${urlPrefix}/submissions`,
			icon: <SubmissionIcon />,
		},
		{
			title: "Settings",
			url: `${urlPrefix}/settings`,
			icon: <SettingsIcon />,
		},
	];

	const headerComponent = (
		<Stack
			spacing={1}
			alignItems="center"
			justifyContent="center"
			minHeight={100}
			my={2}
		>
			<Avatar sx={{ bgcolor: (theme) => theme.palette.secondary.light }}>
				<QuizIcon />
			</Avatar>
			<Stack alignItems="center">
				<Typography variant="h6">Quiz</Typography>
				<Typography variant="body2">{quiz.title}</Typography>
			</Stack>
		</Stack>
	);

	return (
		<DrawerLayout
			headerComponent={headerComponent}
			options={options}
			showBackButton
		>
			{children}
		</DrawerLayout>
	);
};

export default Layout;
