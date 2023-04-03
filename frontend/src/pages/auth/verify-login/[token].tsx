import axios from "axios";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default () => {
	const router = useRouter();
	const { token } = router.query;

	const [data, setData] = useState<any>(null);
	const [error, setError] = useState<any>(null);

	const onClickVerify = async () => {
		try {
			const result = await axios.post(
				`http://localhost:8000/auth/passwordless/verify-login?token=${token}`,
				{},
				{
					withCredentials: true,
				}
			);

			console.log(result);
			setData(result.data);
		} catch (error) {
			console.log(error);
			setError(error);
		}
	};

	useEffect(() => {
		if (token) {
			onClickVerify();
		}
	}, [token]);

	return error ? <div>error</div> : <div>{JSON.stringify(data)}</div>;
};
