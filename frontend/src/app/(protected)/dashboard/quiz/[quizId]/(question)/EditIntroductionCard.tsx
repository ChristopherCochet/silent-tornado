"use client";
import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { SwitchController } from "@/app/(components)/(input)/SwitchController";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import StepperCard from "@/app/(components)/(stepper)/StepperCard";
import StepperNextButton from "@/app/(components)/(stepper)/StepperNextButton";
import { config } from "@/config";
import { useNavigation } from "@/hooks";
import { Quiz } from "@/interfaces/Quiz";
import { updateQuiz } from "@/services/quiz.client";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Image from "next/image";
import { useTransition } from "react";
import AddQuestionButton from "./AddQuestionButton";

type Props = {
	quiz: Quiz;
	companyLogo: string;
	activeStep: number;
	setActiveStep: (step: number) => void;
	totalSteps: number;
};

const EditIntroductionCard = (props: Props) => {
	const { quiz, activeStep, setActiveStep, totalSteps, companyLogo } = props;
	const [isPending, startTransition] = useTransition();
	const router = useNavigation();

	const defaultValues = {
		...quiz,
	};

	const { control } = useAutosaveForm({
		defaultValues,
		onSave: async (data) => {
			await updateQuiz(quiz.id, data);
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
			hideProgressBar
			rightAction={
				(quiz?.questions || []).length ? (
					<StepperNextButton
						activeStep={activeStep}
						setActiveStep={setActiveStep}
						totalSteps={totalSteps}
					/>
				) : (
					<AddQuestionButton
						quizId={quiz.id}
						size="medium"
						variant="text"
					/>
				)
			}
		>
			<Stack spacing={1}>
				{quiz.showCompanyLogo && companyLogo && (
					<Box
						sx={{
							...config.image.sizes.logo,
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
