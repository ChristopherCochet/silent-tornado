"use client";

import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import DeleteFileDialog from "@/app/(components)/DeleteFileDialog";
import { useNavigation } from "@/hooks";
import { Quiz } from "@/interfaces/Quiz";
import {
	deleteQuizBackground,
	uploadQuizBackground,
} from "@/services/quiz.client";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import Delete from "@mui/icons-material/Delete";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { grey } from "@mui/material/colors";
import Image from "next/image";
import { useRef, useState, useTransition } from "react";

type Props = {
	quiz: Quiz;
};

const UploadBgImage = (props: Props) => {
	const { quiz } = props;
	const fileInputRef = useRef<HTMLInputElement>(null);
	const [deleteFileDialogOpen, setDeleteFileDialogOpen] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const [isPending, startTransition] = useTransition();
	const isMutating = isLoading || isPending;
	const router = useNavigation();

	const { register } = useAutosaveForm({
		onSave: async (data: any) => {
			const formData = new FormData();
			formData.append("background-image", data.logo[0]);
			setIsLoading(true);
			await uploadQuizBackground(quiz.id, formData);
			setIsLoading(false);
			startTransition(() => {
				router.refresh();
			});
		},
	});

	const handleImageClick = () => {
		if (quiz?.backgroundImageUrl) return;
		fileInputRef.current?.click();
	};

	const handleImageDelete = async () => {
		await deleteQuizBackground(quiz.id);
		startTransition(() => {
			router.refresh();
		});
		setDeleteFileDialogOpen(false);
	};

	return (
		<form encType="multipart/form-data">
			<input
				{...register("logo")}
				type="file"
				disabled={isMutating}
				style={{ display: "none" }}
				ref={fileInputRef}
			/>

			<Box
				sx={{
					cursor: quiz?.backgroundImageUrl ? "default" : "pointer",
					position: "relative",
					width: 400,
					height: 300,
					borderRadius: 2,
					overflow: "hidden",
					border: (theme) => `1.5px dashed ${grey[500]}`,
				}}
				onClick={handleImageClick}
			>
				{quiz?.backgroundImageUrl ? (
					<>
						<Image
							src={quiz?.backgroundImageUrl}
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
							<Typography>Background Image</Typography>
							<IconButton
								color="inherit"
								onClick={() => setDeleteFileDialogOpen(true)}
							>
								<Delete />
							</IconButton>
							<DeleteFileDialog
								open={deleteFileDialogOpen}
								onClose={() => setDeleteFileDialogOpen(false)}
								handleDelete={handleImageDelete}
							/>
						</Stack>
					</>
				) : (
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
						<Typography variant="h6">Upload Logo</Typography>
					</Stack>
				)}
			</Box>
		</form>
	);
};

export default UploadBgImage;
