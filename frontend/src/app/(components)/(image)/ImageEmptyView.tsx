"use client";

import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
type Props = {
	title: string;
};

const ImageEmptyView = (props: Props) => {
	const { title } = props;
	return (
		<Stack
			sx={{
				position: "absolute",
				bottom: 0,
				left: 0,
				width: "100%",
				height: "100%",
				display: "flex",
				justifyContent: "center",
				alignItems: "center",
				fontWeight: "bold",
				textAlign: "center",
				padding: "10px 0",
			}}
			spacing={1}
		>
			<CloudUploadIcon sx={{ fontSize: 48 }} />
			<Typography variant="h6">{title}</Typography>
		</Stack>
	);
};

export default ImageEmptyView;
