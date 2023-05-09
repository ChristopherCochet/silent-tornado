import { getSubmissionsByQuizId } from "@/services/submission";
import { Metadata } from "next";
import SubmissionsPage from "./SubmissionsPage";

export const metadata: Metadata = {
	title: "Submissions",
};

const Submissions = async ({ params }) => {
	const { quizId } = params;
	const submissions = await getSubmissionsByQuizId(quizId);

	return <SubmissionsPage submissions={submissions} />;
};

export default Submissions;
