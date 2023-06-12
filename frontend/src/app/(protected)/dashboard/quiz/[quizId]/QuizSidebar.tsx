"use client";

import { useNavigation } from "@/hooks/navigation";
import { Quiz } from "@/interfaces/Quiz";
import SubmissionIcon from "@mui/icons-material/Assessment";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import TierIcon from "@mui/icons-material/FormatListNumbered";
import PsychologyAltIcon from "@mui/icons-material/PsychologyAlt";
import {
	default as QuestionsIcon,
	default as QuizIcon,
} from "@mui/icons-material/Quiz";
import SettingsIcon from "@mui/icons-material/Settings";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export type QuizSidebarItem =
	| "questions"
	| "tiers"
	| "submissions"
	| "settings";

type QuizSidebarProps = {
	selected?: QuizSidebarItem;
	quiz: Quiz;
};

const QuizSidebar = (props: QuizSidebarProps) => {
	const { quiz } = props;
	const router = useNavigation();

	const urlPrefix = `/dashboard/quiz/${quiz.id}`;

	return (
		<>
			<Stack
				spacing={1}
				alignItems="center"
				justifyContent="center"
				minHeight={100}
				my={2}
			>
				<Avatar
					sx={{ bgcolor: (theme) => theme.palette.secondary.light }}
				>
					<QuizIcon />
				</Avatar>
				<Stack alignItems="center">
					<Typography variant="h6">Quiz</Typography>
					<Typography variant="body2" textAlign="center">
						{quiz.title}
					</Typography>
				</Stack>
			</Stack>
			<Divider />

			<List style={{ padding: 0 }}>
				<ListItemButton onClick={() => router.push("/")}>
					<ListItemIcon>
						<ChevronLeftIcon />
					</ListItemIcon>
					<ListItemText
						disableTypography
						primary={
							<Typography variant="button">{"Back"}</Typography>
						}
					/>
				</ListItemButton>
				<Divider />
				<ListItemButton
					selected={router.pathName === urlPrefix}
					onClick={() => router.push(urlPrefix)}
				>
					<ListItemIcon>
						<QuestionsIcon />
					</ListItemIcon>
					<ListItemText primary="Questions" />
				</ListItemButton>
				<ListItemButton
					selected={router.pathName === `${urlPrefix}/tiers`}
					onClick={() => router.push(`${urlPrefix}/tiers`)}
				>
					<ListItemIcon>
						<TierIcon />
					</ListItemIcon>
					<ListItemText primary="Tiers" />
				</ListItemButton>
				<ListItemButton
					selected={router.pathName === `${urlPrefix}/submissions`}
					onClick={() => router.push(`${urlPrefix}/submissions`)}
				>
					<ListItemIcon>
						<SubmissionIcon />
					</ListItemIcon>
					<ListItemText primary="Submissions" />
				</ListItemButton>
				<ListItemButton
					selected={router.pathName === `${urlPrefix}/settings`}
					onClick={() => router.push(`${urlPrefix}/settings`)}
				>
					<ListItemIcon>
						<SettingsIcon />
					</ListItemIcon>
					<ListItemText primary="Settings" />
				</ListItemButton>
			</List>
			<Box sx={{ minHeight: 80, flexGrow: 1 }} />
			<List>
				<Divider />
				<ListItemButton
					key="test-quiz"
					onClick={() => router.newTab(`/do/${quiz.slug}`)}
				>
					<ListItemIcon>
						<PsychologyAltIcon />
					</ListItemIcon>
					<ListItemText primary="Test Quiz" />
				</ListItemButton>
			</List>
		</>
	);
};

export default QuizSidebar;
