"use client";
import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { LexicalControllerProps } from "@/app/(components)/(input)/LexicalController";
import { SliderRangeController } from "@/app/(components)/(input)/SliderRangeController";
import Tabs from "@/app/(components)/(tabs)/Tabs";
import { PageHeading } from "@/app/(components)/PageHeading";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { Quiz } from "@/interfaces/Quiz";
import { updateQuiz } from "@/services/quiz.client";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useTransition } from "react";

const LexicalController = dynamic(
	() =>
		import("@/app/(components)/(input)/LexicalController").then(
			(mod) => mod.LexicalController
		),
	{
		loading: () => <Skeleton variant="rounded" height={200} />,
	}
) as React.FC<LexicalControllerProps>;

type Props = { quiz: Quiz };

export const Tiers = (props: Props) => {
	const { quiz } = props;

	const [_isPending, startTransition] = useTransition();
	const router = useNavigation();

	const { showSuccessSnackbar } = useSnackbar();

	const defaultValues = {
		...quiz,
		cutoffRange: [quiz.lowMediumCutoff || 20, quiz.mediumHighCutoff || 80],
	};

	const { control } = useAutosaveForm({
		defaultValues,
		onSave: async (data) => {
			const { cutoffRange = defaultValues.cutoffRange, ...rest } = data;

			const [lowMediumCutoff, mediumHighCutoff] = cutoffRange;

			await updateQuiz(quiz.id, {
				lowMediumCutoff,
				mediumHighCutoff,
				...rest,
			});
			showSuccessSnackbar("Your changes have been saved.");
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
				<LexicalController
					control={control}
					name="lowScoreText"
					elevation={0}
					sx={{
						border: (t) => `1px solid ${t.palette.divider}`,
					}}
				/>
			),
		},
		{
			label: "Medium",
			children: (
				<LexicalController
					control={control}
					name="mediumScoreText"
					elevation={0}
				/>
			),
		},
		{
			label: "High",
			children: (
				<LexicalController
					control={control}
					name="highScoreText"
					elevation={0}
				/>
			),
		},
	];

	return (
		<Stack spacing={1}>
			<PageHeading
				title="Tiers"
				description="We use a 3-tier system to categorize the text that will be sent to the user by email based on their score. When a user scores a low score, based on the threshold you set, they will be shown the text for the low tier and so on."
			/>
			<Card sx={{ minHeight: 250 }}>
				<CardHeader title="Tier thresholds" />
				<CardContent>
					<Typography
						sx={{
							mb: 4,
						}}
					>
						You can customize the thresholds for each tier below by
						moving the slider. The slider represents the percentage
						of the total score.
					</Typography>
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
			<Card sx={{ minHeight: 250 }}>
				<CardHeader title="Tier texts" />
				<CardContent>
					<Typography gutterBottom>
						You can customize the text that will be shown to the
						user for each tier. The text can be written in markdown
						and you can use the toolbar above to help you format the
						text. For more information on markdown, please visit{" "}
						<Link
							href="https://www.markdownguide.org/basic-syntax/"
							target="_blank"
							rel="noreferrer"
						>
							this link
						</Link>
						.
					</Typography>
					<Tabs tabs={tabs} />
				</CardContent>
			</Card>
		</Stack>
	);
};
