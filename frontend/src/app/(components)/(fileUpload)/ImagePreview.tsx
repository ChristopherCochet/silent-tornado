"use client";

import Delete from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import { useState } from "react";
import DeleteFileDialog from "../DeleteFileDialog";

type Props = {
	src: string;
	handleImageDelete: () => void;
};

const ImagePreview = (props: Props) => {
	const { src, handleImageDelete } = props;
	const [deleteFileDialogOpen, setDeleteFileDialogOpen] = useState(false);
	return (
		<>
			<Image
				src={src}
				alt="Company Logo"
				fill
				quality={20}
				style={{ objectFit: "cover" }}
			/>
			<Stack
				sx={{
					position: "absolute",
					bottom: 0,
					left: 0,
					width: "100%",
					height: "30%",
					background: "rgba(0, 0, 0, 0.6)",
					color: "white",
					display: "flex",
					justifyContent: "center",
					alignItems: "center",
					fontWeight: "bold",
					textAlign: "center",
					padding: "10px 0",
					zIndex: (theme) => theme.zIndex.appBar,
				}}
			>
				<Typography>Company Logo</Typography>
				<IconButton
					color="inherit"
					onClick={() => setDeleteFileDialogOpen(true)}
				>
					<Delete />
				</IconButton>
				<DeleteFileDialog
					open={deleteFileDialogOpen}
					onClose={() => setDeleteFileDialogOpen(false)}
					handleDelete={() => {
						handleImageDelete();
						setDeleteFileDialogOpen(false);
					}}
				/>
			</Stack>
		</>
	);
};

export default ImagePreview;
