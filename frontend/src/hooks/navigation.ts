import { useRouter } from "next/router";

export const useNavigation = () => {
	const router = useRouter();

	return {
		push: (path: string) => {
			router.push(path);
		},
		refresh: () => router.replace(router.asPath),
	};
};
