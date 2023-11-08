"use client";

import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

const LoadingSpinner = () => {
	return (
		<Box
			display="flex"
			justifyContent="center"
			alignItems="center"
			sx={{
				py: 8,
				bgcolor: "rgba(255, 255, 255, 0.8)", // Add this line to add a semi-transparent background
				borderRadius: 2,
				width: "100%",
			}}
		>
			<Stack spacing={2} alignItems="center">
				<Typography variant="h5">Loading</Typography>
				<CircularProgress
					variant="indeterminate"
					size={30}
					thickness={4}
				/>
			</Stack>
		</Box>
	);
};

export default LoadingSpinner;
