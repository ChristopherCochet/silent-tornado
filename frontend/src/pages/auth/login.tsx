import axios from "axios";
import { useState } from "react";

export default () => {
	const [email, setEmail] = useState("mike@mike.com");

	const onClickRequest = async (e: any) => {
		await axios
			.post(
				`http://localhost:8000/auth/passwordless/request-login?email=${email}`
			)
			.then((res) => {
				console.log(res);
				return;
			});
	};

	return (
		<>
			<button onClick={onClickRequest}>Request</button>
		</>
	);
};
