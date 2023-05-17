import {
	SnackbarKey,
	useSnackbar as useNotistackSnackbar,
	VariantType,
} from "notistack";
import { useCallback } from "react";

export function useSnackbar() {
	const snackbar = useNotistackSnackbar();
	const defaultMessage = "The changes have been saved.";

	return {
		showToast: useCallback(
			(message?: string, variant: VariantType = "info") =>
				snackbar?.enqueueSnackbar(message || defaultMessage, {
					variant,
				}),
			[snackbar]
		),
		showErrorToast: useCallback(
			(message?: string) =>
				snackbar?.enqueueSnackbar(message || defaultMessage, {
					variant: "error",
				}),
			[snackbar]
		),
		showSuccessToast: useCallback(
			(message?: string) =>
				snackbar?.enqueueSnackbar(message || defaultMessage, {
					variant: "success",
				}),
			[snackbar]
		),
		closeToast: useCallback(
			(snackbarId: SnackbarKey) => snackbar?.closeSnackbar(snackbarId),
			[snackbar]
		),
	};
}
