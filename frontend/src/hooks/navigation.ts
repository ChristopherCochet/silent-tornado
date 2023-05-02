"use client";

import {
	redirect as NextRedirect,
	useParams,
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
		params: useParams(),
		back: () => router.back(),
		refresh: () => router.refresh(),
		hardReload: () => {
			window.location.href = window.location.pathname;
		},
		newTab: (url: string) => {
			window.open(url, "_blank");
		},
		redirect: (path: string) => {
			NextRedirect(path);
		},
	};
};
