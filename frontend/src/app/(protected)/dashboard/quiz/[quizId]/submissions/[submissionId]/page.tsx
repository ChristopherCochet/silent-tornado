import { getSubmissionById } from "@/services/submission";

export default async function SubmissionPage({ params }) {
	const { submissionId } = params;

	const submission = await getSubmissionById(submissionId);

	return <div>{JSON.stringify(submission)}</div>;
}
