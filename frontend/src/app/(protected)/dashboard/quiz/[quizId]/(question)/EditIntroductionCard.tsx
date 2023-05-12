"use client";
import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { SwitchController } from "@/app/(components)/(input)/SwitchController";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import StepperCard from "@/app/(components)/(stepper)/StepperCard";
import { useNavigation } from "@/hooks";
import { Quiz } from "@/interfaces/Quiz";
import performMutation from "@/utils/performMutation";
import { Box, Stack } from "@mui/material";
import Image from "next/image";
import { useState, useTransition } from "react";

type Props = {
	quiz: Quiz;
	companyLogo: string;
	activeStep: number;
	setActiveStep: (step: number) => void;
	totalSteps: number;
};

const EditIntroductionCard = (props: Props) => {
	const { quiz, activeStep, setActiveStep, totalSteps, companyLogo } = props;
	const [isLoading, setIsLoading] = useState(false);
	const [isPending, startTransition] = useTransition();
	const router = useNavigation();

	const defaultValues = {
		...quiz,
	};

	const { control } = useAutosaveForm({
		defaultValues,
		onSave: async (data) => {
			await performMutation(
				`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/quiz/${quiz.id}`,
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
		<StepperCard
			title="Introduction"
			activeStep={activeStep}
			setActiveStep={setActiveStep}
			totalSteps={totalSteps}
			leftAction={null}
			showProgressBar={false}
		>
			<Stack spacing={1}>
				{quiz.showCompanyLogo && companyLogo && (
					<Box
						sx={{
							width: 100,
							height: 100,
							position: "relative",
							alignSelf: "center",
						}}
					>
						<Image
							src={companyLogo}
							alt="Company logo"
							fill
							style={{
								objectFit: "cover",
								borderRadius: "50%",
							}}
						/>
					</Box>
				)}
				<Box sx={{ alignSelf: "center" }}>
					<SwitchController
						control={control}
						name="showCompanyLogo"
						label="Show company logo"
					/>
				</Box>
				<TextFieldController
					control={control}
					name="introduction"
					label="Introduction"
					multiline
					minRows={4}
				/>
			</Stack>
		</StepperCard>
	);
};

export default EditIntroductionCard;
