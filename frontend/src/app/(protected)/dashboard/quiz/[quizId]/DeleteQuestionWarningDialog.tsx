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
};

const DeleteQuestionWarningDialog = (props: Props) => {
	const { open, handleClose, handleDelete } = props;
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
				<Button
					onClick={() => {
						handleDelete();
						handleClose();
					}}
					autoFocus
					color="error"
				>
					Delete
				</Button>
			</DialogActions>
		</Dialog>
	);
};

export default DeleteQuestionWarningDialog;
