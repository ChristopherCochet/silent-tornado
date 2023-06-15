"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import AddQuizButton from "./AddQuizButton";

type Props = {};

const DashboardQuizzesEmpty = (props: Props) => {
	return (
		<Box
			display="flex"
			alignItems="center"
			justifyContent="center"
			width="100%"
			height="100%"
		>
			<Stack spacing={3} alignItems="center" textAlign="center">
				<Typography variant="h5" color="text.secondary">
					Welcome to Leadspotr! Create your first quiz to get started.
				</Typography>
				<AddQuizButton size="large" />
			</Stack>
		</Box>
	);
};

export default DashboardQuizzesEmpty;
