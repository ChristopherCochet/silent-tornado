"use client";

import ImageEmptyView from "@/app/(components)/(fileUpload)/ImageEmptyView";
import ImagePreview from "@/app/(components)/(fileUpload)/ImagePreview";
import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { useNavigation } from "@/hooks";
import { Quiz } from "@/interfaces/Quiz";
import {
	deleteQuizBackground,
	uploadQuizBackground,
} from "@/services/quiz.client";
import Box from "@mui/material/Box";
import { grey } from "@mui/material/colors";
import { useRef, useState, useTransition } from "react";

type Props = {
	quiz: Quiz;
};

const UploadBgImage = (props: Props) => {
	const { quiz } = props;
	const fileInputRef = useRef<HTMLInputElement>(null);
	const [isLoading, setIsLoading] = useState(false);
	const [isPending, startTransition] = useTransition();
	const isMutating = isLoading || isPending;
	const router = useNavigation();

	const { register } = useAutosaveForm({
		onSave: async (data: any) => {
			const formData = new FormData();
			formData.append("background-image", data.background_image[0]);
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
	};

	return (
		<>
			<form encType="multipart/form-data">
				<input
					{...register("background_image")}
					type="file"
					disabled={isMutating}
					hidden
					ref={fileInputRef}
					accept="image/*"
				/>
			</form>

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
					<ImagePreview
						src={quiz?.backgroundImageUrl}
						handleImageDelete={handleImageDelete}
					/>
				) : (
					<ImageEmptyView title="Upload Background Image" />
				)}
			</Box>
		</>
	);
};

export default UploadBgImage;
