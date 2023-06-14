import { getSubmissionsByQuizId } from "@/services/submission";
import { Metadata } from "next";
import SubmissionsPage from "./SubmissionsPage";

export const metadata: Metadata = {
	title: "Submissions",
};

interface Props {
	params: {
		quizId: string;
	};
}

const Submissions = async (props: Props) => {
	const {
		params: { quizId },
	} = props;

	const submissions = await getSubmissionsByQuizId(quizId);

	return <SubmissionsPage submissions={submissions} />;
};

export default Submissions;
