"use client";

import SubmissionPreview from "@/app/(components)/(submission)/SubmissionPreview";
import { Quiz } from "@/interfaces/Quiz";
import { Submission } from "@/interfaces/Submission";

type Props = {
	submission: Submission;
	quiz: Quiz;
};

const SubmissionContainer = (props: Props) => {
	const { submission, quiz } = props;

	return <SubmissionPreview submission={submission} quiz={quiz} />;
};

export default SubmissionContainer;
