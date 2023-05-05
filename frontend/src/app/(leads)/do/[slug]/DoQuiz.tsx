"use client";

import { Quiz } from "@/interfaces/Quiz";

import LoadingSpinner from "@/app/(components)/LoadingSpinner";
import useSubmission from "@/hooks/submission";
import QuestionStepper from "./QuestionStepper";

type Props = {
	quiz: Quiz;
};

const DoQuiz = (props: Props) => {
	const { quiz } = props;

	const submission = useSubmission(quiz);
	// const [submissionId, setSubmissionId] = useLocalStorage(
	// 	`submissionId-${quiz.slug}`,
	// 	""
	// );

	// const [submission, setSubmission] = useState<Submission>();

	// useEffect(() => {
	// 	// Create a new submission if there is no submissionId in localStorage
	// 	if (!submissionId) {
	// 		createSubmissionForQuiz(quiz?.id).then((s) => {
	// 			setSubmissionId(s?.id?.toString());
	// 			setSubmission(s);
	// 		});
	// 	}
	// }, []);

	// useEffect(() => {
	// 	if (submissionId) {
	// 		getSubmissionById(submissionId).then((submission) => {
	// 			setSubmission(submission);
	// 		});
	// 	}
	// }, []);

	if (!submission) {
		return <LoadingSpinner />;
	}

	return <QuestionStepper quiz={quiz} submission={submission} />;
};

export default DoQuiz;
