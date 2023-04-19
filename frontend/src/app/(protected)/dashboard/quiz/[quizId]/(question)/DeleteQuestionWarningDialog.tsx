import { LoadingButton } from "@mui/lab";
import {
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogContentText,
	DialogTitle,
} from "@mui/material";

type Props = {
	open: boolean;
	handleClose: () => void;
	handleDelete: () => void;
	disabled?: boolean;
};

const DeleteQuestionWarningDialog = (props: Props) => {
	const { open, handleClose, handleDelete, disabled } = props;
	return (
		<Dialog open={open} onClose={handleClose}>
			<DialogTitle>Delete Question</DialogTitle>
			<DialogContent>
				<DialogContentText>
					Are you sure you want to delete this question?
				</DialogContentText>
			</DialogContent>
			<DialogActions>
				<Button onClick={handleClose} color="inherit">
					Cancel
				</Button>
				<LoadingButton
					onClick={handleDelete}
					autoFocus
					color="error"
					disabled={disabled}
					loading={disabled}
				>
					Delete
				</LoadingButton>
			</DialogActions>
		</Dialog>
	);
};

export default DeleteQuestionWarningDialog;
