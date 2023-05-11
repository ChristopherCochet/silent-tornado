"use client";

import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { useNavigation } from "@/hooks";
import { Company } from "@/interfaces/Company";
import {
	deleteCompanyLogo,
	uploadCompanyLogo,
} from "@/services/company.client";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import Delete from "@mui/icons-material/Delete";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { grey } from "@mui/material/colors";
import Image from "next/image";
import { useRef, useState, useTransition } from "react";
import DeleteFileDialog from "../../../../(components)/DeleteFileDialog";

type Props = {
	company: Company;
};

const UploadCompanyImage = (props: Props) => {
	const { company } = props;
	const fileInputRef = useRef<HTMLInputElement>(null);
	const [deleteFileDialogOpen, setDeleteFileDialogOpen] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const [isPending, startTransition] = useTransition();
	const isMutating = isLoading || isPending;
	const router = useNavigation();

	const { register } = useAutosaveForm({
		onSave: async (data: any) => {
			const formData = new FormData();
			formData.append("logo", data.logo[0]);
			setIsLoading(true);
			await uploadCompanyLogo(company.id, formData);
			setIsLoading(false);
			startTransition(() => {
				router.refresh();
			});
		},
	});

	const handleImageClick = () => {
		if (company?.logoUrl) return;
		fileInputRef.current?.click();
	};

	const handleImageDelete = async () => {
		await deleteCompanyLogo(company.id);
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
					cursor: company?.logoUrl ? "default" : "pointer",
					position: "relative",
					width: 200,
					height: 200,
					borderRadius: 2,
					overflow: "hidden",
					border: (theme) => `1.5px dashed ${grey[500]}`,
				}}
				onClick={handleImageClick}
			>
				{company?.logoUrl ? (
					<>
						<Image
							src={company?.logoUrl}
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

export default UploadCompanyImage;
