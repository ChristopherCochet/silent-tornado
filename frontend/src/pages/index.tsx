import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export default function Home() {
	const userId = "1";

	const { data, isError, error, isLoading } = useQuery({
		queryKey: ["getUser", userId],
		queryFn: () =>
			axios.get(`http://localhost:8000/users/${userId}`).then((res) => {
				console.log(res.data);
				return res.data;
			}),
	});

	let user = data;

	if (isLoading) {
		return <div>Loading...</div>;
	}

	if (isError) {
		return <pre>An error has happened</pre>;
	}

	return <div>{`This is user: ${JSON.stringify(user)}`}</div>;
}
