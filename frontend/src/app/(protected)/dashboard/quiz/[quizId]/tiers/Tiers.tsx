"use client";
import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { LexicalController } from "@/app/(components)/(input)/LexicalController";
import { SliderRangeController } from "@/app/(components)/(input)/SliderRangeController";
import { useNavigation } from "@/hooks";
import { Quiz } from "@/interfaces/Quiz";
import { Card, CardContent, CardHeader, Stack } from "@mui/material";
import { useTransition } from "react";

type Props = { quiz: Quiz };

export const Tiers = (props: Props) => {
	const { quiz } = props;

	const [_isPending, startTransition] = useTransition();
	const router = useNavigation();

	const defaultValues = {
		...quiz,
		cutoffRange: [quiz.lowMediumCutoff || 20, quiz.mediumHighCutoff || 80],
	};

	const { control } = useAutosaveForm({
		defaultValues,
		onSave: async (data) => {
			// const { cutoffRange, ...rest } = data;
			// const [lowMediumCutoff, mediumHighCutoff] = cutoffRange!;
			// await mutateFetch(
			// 	`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/quiz/${quiz.id}`,
			// 	{
			// 		data: {
			// 			...defaultValues,
			// 			lowMediumCutoff,
			// 			mediumHighCutoff,
			// 			...rest,
			// 		},
			// 		headers: {
			// 			"Content-Type": "application/json",
			// 		},
			// 		method: "PUT",
			// 		credentials: "include",
			// 	}
			// );
			// startTransition(() => {
			// 	router.refresh();
			// });
		},
		mode: "onChange",
	});

	return (
		<Card>
			<CardHeader title="Tiers" />
			<CardContent>
				<Stack spacing={2}>
					<SliderRangeController
						control={control}
						name="cutoffRange"
						step={10}
						min={0}
						max={100}
						valueLabelDisplay="auto"
					/>
					<LexicalController control={control} name="lowScoreText" />
				</Stack>
			</CardContent>
		</Card>
	);
};
