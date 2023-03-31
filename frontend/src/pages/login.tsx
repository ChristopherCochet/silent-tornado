import axios from "axios";
import { useState } from "react";

export default () => {
	const [email, setEmail] = useState("mike@mike.com");
	const [token, setToken] = useState("");

	const onClickRequest = async (e: any) => {
		await axios
			.post(
				`http://localhost:8000/auth/passwordless/request-login?email=${email}`
			)
			.then((res) => {
				setToken(res.data.token);
				return;
			});
	};

	const onClickVerify = async (e: any) => {
		await axios.post(
			`http://localhost:8000/auth/passwordless/verify-login?token=${token}`,
			{},
			{
				withCredentials: true,
			}
		);
	};

	return (
		<>
			<button onClick={onClickRequest}>Request</button>
			<button onClick={onClickVerify}>Verify</button>
		</>
	);
};
