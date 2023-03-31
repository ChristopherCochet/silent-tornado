import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export default function Home() {
	const userId = "2";

	const { data, isError, error, isLoading } = useQuery({
		queryKey: ["getUser", userId],
		queryFn: async () =>
			await axios
				.get(`http://localhost:8000/users/${userId}`, {
					withCredentials: true,
				})
				.then((res) => {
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
