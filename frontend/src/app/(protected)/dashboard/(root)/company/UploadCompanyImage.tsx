"use client";

import ImageEmptyView from "@/app/(components)/(fileUpload)/ImageEmptyView";
import ImagePreview from "@/app/(components)/(fileUpload)/ImagePreview";
import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { useNavigation } from "@/hooks";
import { Company } from "@/interfaces/Company";
import {
	deleteCompanyLogo,
	uploadCompanyLogo,
} from "@/services/company.client";
import Box from "@mui/material/Box";
import { grey } from "@mui/material/colors";
import { useRef, useState, useTransition } from "react";

type Props = {
	company: Company;
};

const UploadCompanyImage = (props: Props) => {
	const { company } = props;
	const fileInputRef = useRef<HTMLInputElement>(null);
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
		fileInputRef.current?.click();
	};

	const handleImageDelete = async () => {
		await deleteCompanyLogo(company.id);
		startTransition(() => {
			router.refresh();
		});
	};

	return (
		<form>
			<input
				type="file"
				disabled={isMutating}
				hidden
				{...register("logo")}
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
					<ImagePreview
						src={company?.logoUrl}
						handleImageDelete={handleImageDelete}
					/>
				) : (
					<ImageEmptyView title="Upload Company Logo" />
				)}
			</Box>
		</form>
	);
};

export default UploadCompanyImage;
