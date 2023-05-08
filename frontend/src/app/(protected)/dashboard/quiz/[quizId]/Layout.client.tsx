"use client";

import DrawerLayout, { SidebarOption } from "@/app/(components)/DrawerLayout";
import { useNavigation } from "@/hooks";
import { Quiz } from "@/interfaces/Quiz";

import SubmissionIcon from "@mui/icons-material/Assessment";
import TierIcon from "@mui/icons-material/FormatListNumbered";
import PsychologyAltIcon from "@mui/icons-material/PsychologyAlt";
import {
	default as QuestionsIcon,
	default as QuizIcon,
} from "@mui/icons-material/Quiz";
import SettingsIcon from "@mui/icons-material/Settings";
import Avatar from "@mui/material/Avatar";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ReactNode } from "react";

interface Props {
	children: ReactNode;
	quiz: Quiz;
}

const Layout = (props: Props) => {
	const { children, quiz } = props;

	const urlPrefix = `/dashboard/quiz/${quiz.id}`;
	const router = useNavigation();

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

	const footerComponent = (
		<ListItemButton
			key="test-quiz"
			onClick={() => router.newTab(`/do/${quiz.slug}`)}
		>
			<ListItemIcon>
				<PsychologyAltIcon />
			</ListItemIcon>
			<ListItemText primary="Test Quiz" />
		</ListItemButton>
	);

	return (
		<DrawerLayout
			headerComponent={headerComponent}
			footerComponent={footerComponent}
			options={options}
			showBackButton
		>
			{children}
		</DrawerLayout>
	);
};

export default Layout;
