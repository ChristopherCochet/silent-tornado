import { getSubmissionsByQuizId } from "@/services/submission";
import SubmissionsPage from "./SubmissionsPage";

type Props = {};

const Submissions = async ({ params }) => {
	const { quizId } = params;
	const submissions = await getSubmissionsByQuizId(quizId);

	return <SubmissionsPage submissions={submissions} />;
};

export default Submissions;
