import { useLogin } from "@/services";
import { useState } from "react";

export default () => {
	const [email, setEmail] = useState("mike@mike.com");

	const { login, isLoading, error } = useLogin();

	if (isLoading) {
		return <div>Loading...</div>;
	}

	if (error) {
		return <pre>An error has happened</pre>;
	}

	return (
		<>
			<button onClick={() => login({ email })}>Request</button>
		</>
	);
};
