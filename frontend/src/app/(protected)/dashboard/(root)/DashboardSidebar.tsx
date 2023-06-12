"use client";

import { useNavigation } from "@/hooks/navigation";
import CompanyIcon from "@mui/icons-material/Business";
import PersonIcon from "@mui/icons-material/Person";
import QuizIcon from "@mui/icons-material/Quiz";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";

type Props = {};

const DashboardSidebar = (props: Props) => {
	const router = useNavigation();
	const urlPrefix = "/dashboard";

	return (
		<>
			<List>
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
