"use client";
import { ImagePicker } from "@/app/(components)/(image)/ImagePicker";
import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import { useNavigation } from "@/hooks";
import { Company } from "@/interfaces/Company";
import {
	deleteCompanyLogo,
	uploadCompanyLogo,
} from "@/services/company.client";
import mutateFetch from "@/utils/mutateFetch";
import styled from "@emotion/styled";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Stack from "@mui/material/Stack";
import { useState, useTransition } from "react";

const PREFIX = "CompanySettings";

const classes = {
	placeholder: `${PREFIX}-placeholder`,
	placeholderMobile: `${PREFIX}-placeholderMobile`,
};

const StyledDesktopImagePicker = styled(ImagePicker)(() => ({
	[`& .${classes.placeholder}`]: {
		width: 320,
		height: 80,
	},
}));

type Props = {
	company: Company;
};

const CompanySettings = (props: Props) => {
	const { company } = props;

	const [isLoading, setIsLoading] = useState(false);
	const [isPending, startTransition] = useTransition();
	const router = useNavigation();

	const defaultValues = {
		...company,
	};

	const { control } = useAutosaveForm({
		defaultValues,
		onSave: async (data) => {
			await mutateFetch(
				`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/company/${company.id}`,
				{
					data: { ...defaultValues, ...data },
					headers: {
						"Content-Type": "application/json",
					},
					method: "PUT",
					credentials: "include",
				}
			);
			startTransition(() => {
				router.refresh();
			});
		},
		mode: "onChange",
	});

	return (
		<Card>
			<CardHeader title="Company settings" />
			<CardContent>
				<Stack spacing={2}>
					<TextFieldController
						control={control}
						name="name"
						label="Company name"
					/>
					<TextFieldController
						control={control}
						name="website"
						label="Company website"
					/>

					<StyledDesktopImagePicker
						imageUrl={company?.logoUrl}
						placeholderText={"Upload company logo"}
						uploading={isLoading}
						onPickImage={async (image, crop) => {
							const formData = new FormData();
							formData.append("crop_data", JSON.stringify(crop));
							formData.append("logo", image, "image.png");
							setIsLoading(true);
							await uploadCompanyLogo(company.id, formData);
							setIsLoading(false);
							startTransition(() => {
								router.refresh();
							});
						}}
						onDelete={async () => {
							await deleteCompanyLogo(company.id);
							startTransition(() => {
								router.refresh();
							});
						}}
						classes={{
							placeholder: classes.placeholder,
						}}
						aspectRatio={1}
						style={{
							height: 400,
							width: 400,
						}}
					/>
				</Stack>
			</CardContent>
		</Card>
	);
};

export default CompanySettings;
