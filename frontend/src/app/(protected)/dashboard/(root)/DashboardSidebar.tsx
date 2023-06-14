"use client";

import { useNavigation } from "@/hooks/navigation";
import CompanyIcon from "@mui/icons-material/Business";
import PersonIcon from "@mui/icons-material/Person";
import QuizIcon from "@mui/icons-material/Quiz";
import Avatar from "@mui/material/Avatar";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

const DashboardSidebar = (props) => {
	const router = useNavigation();
	const urlPrefix = "/dashboard";

	const { me } = props;
	return (
		<>
			<List sx={{ padding: 0 }}>
				<Stack
					spacing={1}
					alignItems="center"
					justifyContent="center"
					minHeight={100}
					my={2}
				>
					<Avatar
						sx={{
							bgcolor: (theme) => theme.palette.secondary.light,
						}}
					>
						<PersonIcon />
					</Avatar>
					<Stack alignItems="center">
						<Typography variant="h6">{me?.name}</Typography>
						<Typography variant="body2" textAlign="center">
							{me?.company?.name}
						</Typography>
					</Stack>
				</Stack>
				<Divider />
				<ListItemButton
					selected={router.pathName === urlPrefix}
					onClick={() => router.push(urlPrefix)}
				>
					<ListItemIcon>
						<QuizIcon />
					</ListItemIcon>
					<ListItemText primary="My quizzes" />
				</ListItemButton>
				<ListItemButton
					selected={router.pathName === `${urlPrefix}/user`}
					onClick={() => router.push(`${urlPrefix}/user`)}
				>
					<ListItemIcon>
						<PersonIcon />
					</ListItemIcon>
					<ListItemText primary="User settings" />
				</ListItemButton>
				<ListItemButton
					selected={router.pathName === `${urlPrefix}/company`}
					onClick={() => router.push(`${urlPrefix}/company`)}
				>
					<ListItemIcon>
						<CompanyIcon />
					</ListItemIcon>
					<ListItemText primary="Company settings" />
				</ListItemButton>
			</List>
		</>
	);
};

export default DashboardSidebar;
