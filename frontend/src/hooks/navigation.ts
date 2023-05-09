"use client";

import {
	redirect as NextRedirect,
	useParams,
	usePathname,
	useRouter,
	useSearchParams,
} from "next/navigation";

export const useNavigation = () => {
	const router = useRouter();

	return {
		push: (path: string) => {
			router.push(path);
		},
		replace: (path: string) => {
			router.replace(path);
		},
		pathName: usePathname(),
		params: useParams(),
		searchParams: useSearchParams(),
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
