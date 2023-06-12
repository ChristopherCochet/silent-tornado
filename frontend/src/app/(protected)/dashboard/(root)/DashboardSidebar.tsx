"use client";

import { useNavigation } from "@/hooks/navigation";
import CompanyIcon from "@mui/icons-material/Business";
import HomeIcon from "@mui/icons-material/Home";
import PersonIcon from "@mui/icons-material/Person";
import Box from "@mui/material/Box";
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
			<List style={{ padding: 0 }}>
				<ListItemButton
					selected={router.pathName === urlPrefix}
					onClick={() => router.push(urlPrefix)}
				>
					<ListItemIcon>
						<HomeIcon />
					</ListItemIcon>
					<ListItemText primary="Questions" />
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
			<Box sx={{ minHeight: 80, flexGrow: 1 }} />
			{/* <List
				sx={{
					display: "flex",
					justifyContent: "center",
					alignItems: "center",
					width: "100%",
				}}
			>
				<AddQuizButton variant="contained" />
			</List> */}
		</>
	);
};

export default DashboardSidebar;
