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
		showSnackbar: useCallback(
			(message?: string, variant: VariantType = "info") =>
				snackbar?.enqueueSnackbar(message || defaultMessage, {
					variant,
				}),
			[snackbar]
		),
		showErrorSnackbar: useCallback(
			(message?: string) =>
				snackbar?.enqueueSnackbar(message || defaultMessage, {
					variant: "error",
				}),
			[snackbar]
		),
		showSuccessSnackbar: useCallback(
			(message?: string) =>
				snackbar?.enqueueSnackbar(message || defaultMessage, {
					variant: "success",
				}),
			[snackbar]
		),
		closeSnackbar: useCallback(
			(snackbarId: SnackbarKey) => snackbar?.closeSnackbar(snackbarId),
			[snackbar]
		),
	};
}
