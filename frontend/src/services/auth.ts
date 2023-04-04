import { User } from "@/interfaces/User";
import { useMutation, useQuery } from "@tanstack/react-query";
import axios, { AxiosError } from "axios";

export const useMe = () => {
	const { data, isLoading, error, isError } = useQuery<User, AxiosError>({
		queryKey: ["me"],
		queryFn: async () => {
			const response = await axios.get(`http://localhost:8000/me`, {
				withCredentials: true,
			});
			return response.data;
		},
	});

	return {
		me: data || null,
		isLoading,
		error: error?.response?.data || error?.message,
		isError,
	};
};

export const useLogin = () => {
	const { mutate, isLoading, error, isSuccess } = useMutation<
		User,
		AxiosError,
		{
			email: string;
		}
	>({
		mutationKey: ["login"],
		mutationFn: async (data) => {
			const { email } = data;

			const response = await axios.post(
				`http://localhost:8000/auth/passwordless/request-login?email=${email}`
			);
			return response.data;
		},
	});

	const mutateError = error?.response?.data || error?.message;

	return {
		login: mutate,
		isLoading,
		error: mutateError,
		isSuccess,
	};
};

export const useVerifyLogin = ({
	verificationToken,
}: {
	verificationToken: string;
}) => {
	const { data, isLoading, error } = useQuery<User, AxiosError>({
		queryKey: ["verifyLogin"],
		queryFn: async () => {
			const response = await axios.get(
				`http://localhost:8000/auth/passwordless/verify-login?token=${verificationToken}`,
				{
					withCredentials: true,
				}
			);
			return response.data;
		},
	});

	return {
		data,
		isLoading,
		error: error?.response?.data || error?.message,
	};
};
