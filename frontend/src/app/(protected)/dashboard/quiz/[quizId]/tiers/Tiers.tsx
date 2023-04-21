"use client";
import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { LexicalController } from "@/app/(components)/(input)/LexicalController";
import { SliderRangeController } from "@/app/(components)/(input)/SliderRangeController";
import Tabs from "@/app/(components)/(tabs)/Tabs";
import { useNavigation } from "@/hooks";
import { Quiz } from "@/interfaces/Quiz";
import mutateFetch from "@/utils/mutateFetch";
import {
	Card,
	CardContent,
	CardHeader,
	Stack,
	Typography,
} from "@mui/material";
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
			const { cutoffRange = defaultValues.cutoffRange, ...rest } = data;

			const [lowMediumCutoff, mediumHighCutoff] = cutoffRange;

			await mutateFetch(
				`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/quiz/${quiz.id}`,
				{
					data: {
						...defaultValues,
						lowMediumCutoff: cutoffRange[0],
						mediumHighCutoff: cutoffRange[1],
						...rest,
					},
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

	const tabs = [
		{
			label: "Low",
			children: (
				<LexicalController control={control} name="lowScoreText" />
			),
		},
		{
			label: "Medium",
			children: (
				<LexicalController control={control} name="mediumScoreText" />
			),
		},
		{
			label: "High",
			children: (
				<LexicalController control={control} name="highScoreText" />
			),
		},
	];

	return (
		<Card>
			<CardHeader title="Tiers" />
			<CardContent>
				<Stack spacing={10}>
					<Stack spacing={1}>
						<Typography variant="h6">Score cutoffs</Typography>
						<SliderRangeController
							control={control}
							name="cutoffRange"
							step={10}
							min={0}
							max={100}
							valueLabelDisplay="auto"
						/>
					</Stack>
					<Stack spacing={1}>
						<Typography variant="h6">Score tier texts</Typography>
						<Tabs tabs={tabs} />
					</Stack>
				</Stack>
			</CardContent>
		</Card>
	);
};
