"use client";
import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { SliderRangeController } from "@/app/(components)/(input)/SliderRangeController";
import Tabs from "@/app/(components)/(tabs)/Tabs";
import { useNavigation } from "@/hooks";
import { Quiz } from "@/interfaces/Quiz";
import performMutation from "@/utils/performMutation";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import dynamic from "next/dynamic";
import { useTransition } from "react";

const LexicalController = dynamic(
	() =>
		import("@/app/(components)/(input)/LexicalController").then(
			(mod) => mod.LexicalController
		),
	{
		loading: () => <Skeleton variant="rounded" height={200} />,
	}
) as React.FC<any>;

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

			await performMutation(
				`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/quiz/${quiz.id}`,
				{
					data: {
						...defaultValues,
						lowMediumCutoff,
						mediumHighCutoff,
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
		<Stack spacing={2}>
			<Card sx={{ minHeight: 250 }}>
				<CardHeader title="Tiers" />
				<CardContent>
					<SliderRangeController
						control={control}
						name="cutoffRange"
						step={10}
						min={0}
						max={100}
						valueLabelDisplay="auto"
					/>
				</CardContent>
			</Card>
			<Stack spacing={1}>
				<Tabs tabs={tabs} />
			</Stack>
		</Stack>
	);
};
