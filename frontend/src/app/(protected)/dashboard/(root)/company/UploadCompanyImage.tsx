"use client";

import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { useNavigation } from "@/hooks";
import { Company } from "@/interfaces/Company";
import { useState, useTransition } from "react";

type Props = {
	company: Company;
};

const UploadCompanyImage = (props: Props) => {
	const { company } = props;
	const onSubmit = async (data: any) => {
		const formData = new FormData();
		formData.append("logo", data.logo[0]);
		setIsLoading(true);
		await fetch(
			`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/company/${company.id}/logo`,
			{
				method: "POST",
				body: formData,
				credentials: "include",
			}
		);
		setIsLoading(false);
		startTransition(() => {
			router.refresh();
		});
	};
	const { register } = useAutosaveForm({
		onSave: onSubmit,
	});
	const [isLoading, setIsLoading] = useState(false);
	const [isPending, startTransition] = useTransition();
	const isMutating = isLoading || isPending;
	const router = useNavigation();

	return (
		<form encType="multipart/form-data">
			<input {...register("logo")} type="file" disabled={isMutating} />
		</form>
	);
};

export default UploadCompanyImage;
