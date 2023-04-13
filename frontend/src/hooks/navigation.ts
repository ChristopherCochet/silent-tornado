import {
	redirect as NextRedirect,
	usePathname,
	useRouter,
} from "next/navigation";

export const useNavigation = () => {
	const router = useRouter();

	return {
		push: (path: string) => {
			router.push(path);
		},
		pathName: usePathname(),
		refresh: () => router.refresh(),
		redirect: (path: string) => {
			NextRedirect(path);
		},
	};
};
