import { useQuery } from "@tanstack/react-query";

export default function Home() {
	const quizId = "1";

	const { data, isError, error, isLoading } = useQuery({
		queryKey: ["getQuiz", quizId],
		queryFn: () =>
			fetch(`http://localhost:8000/quiz/${quizId}`).then((res) =>
				res.json()
			),
	});

	let quiz = data?.quiz;

	if (isLoading) {
		return <div>Loading...</div>;
	}

	if (isError) {
		return <pre>An error has happened</pre>;
	}

	return <div>{`This is quiz: ${quiz}`}</div>;
}
