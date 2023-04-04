import { useMe } from "@/services";

export default function Home() {
	const { data, isLoading, error, isError } = useMe();

	return <div>{`This is user: ${JSON.stringify(data)}`}</div>;
}
