"use client";
import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import { useNavigation } from "@/hooks";
import { Company } from "@/interfaces/Company";
import mutateFetch from "@/utils/mutateFetch";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Stack from "@mui/material/Stack";
import { useTransition } from "react";
import UploadCompanyImage from "./UploadCompanyImage";

type Props = {
	company: Company;
};

const CompanySettings = (props: Props) => {
	const { company } = props;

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
					<UploadCompanyImage company={company} />
				</Stack>
			</CardContent>
		</Card>
	);
};

export default CompanySettings;
