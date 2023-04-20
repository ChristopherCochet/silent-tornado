"use client";
import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { useNavigation } from "@/hooks";
import { Quiz } from "@/interfaces/Quiz";
import { Card, CardContent, CardHeader, Stack } from "@mui/material";
import { useTransition } from "react";

type Props = { quiz: Quiz };

export const Tiers = (props: Props) => {
	const { quiz } = props;

	const [isPending, startTransition] = useTransition();
	const router = useNavigation();

	const defaultValues = {
		...quiz,
	};

	const { control } = useAutosaveForm({
		defaultValues,
		onSave: async (data) => {
			const body = JSON.stringify({ ...defaultValues, ...data });
			await fetch(
				`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/quiz/${quiz.id}`,
				{
					body,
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
			<CardHeader title="Tiers" />
			<CardContent>
				<Stack spacing={2}></Stack>
			</CardContent>
		</Card>
	);
};
