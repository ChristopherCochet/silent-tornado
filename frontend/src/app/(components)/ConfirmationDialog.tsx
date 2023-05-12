"use client";

import LoadingButton from "@mui/lab/LoadingButton";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

interface ConfirmationDialogProps {
	open?: boolean;
	title?: string;
	message: string;
	cancelButtonText?: string;
	continueButtonText?: string;
	onCancel?: () => void;
	onContinue?: () => void;
	onClick?: (event) => void;
	careful?: boolean;
	waiting?: boolean;
}

export function ConfirmationDialog(props: ConfirmationDialogProps) {
	const {
		open = true,
		careful = false,
		title,
		message,
		cancelButtonText = "Cancel",
		continueButtonText = "Continue",
		onCancel,
		onContinue,
		onClick,
		waiting = false,
	} = props;

	return (
		<Dialog open={open} onClose={onCancel} onClick={onClick}>
			{title && <DialogTitle>{title}</DialogTitle>}
			<DialogContent>
				<DialogContentText>{message}</DialogContentText>
			</DialogContent>
			{!careful && (
				<DialogActions>
					{onCancel && (
						<Button onClick={onCancel}>{cancelButtonText}</Button>
					)}

					<LoadingButton
						data-cy="confirmationDialogSubmit"
						color="primary"
						onClick={onContinue}
						disabled={waiting}
						loading={waiting}
					>
						{continueButtonText}
					</LoadingButton>
				</DialogActions>
			)}
			{careful && (
				<DialogActions>
					<LoadingButton
						onClick={onContinue}
						color="error"
						data-cy="confirmationDialogSubmit"
						disabled={waiting}
						loading={waiting}
					>
						{continueButtonText}
					</LoadingButton>

					{onCancel && (
						<Button onClick={onCancel} variant="outlined">
							{cancelButtonText}
						</Button>
					)}
				</DialogActions>
			)}
		</Dialog>
	);
}
