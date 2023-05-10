"use client";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";

type Props = {
	open: boolean;
	onClose: () => void;
	handleDelete: () => void;
};

const DeleteFileDialog = (props: Props) => {
	const { open, onClose, handleDelete } = props;

	const handleClickDelete = () => {
		handleDelete();
		onClose();
	};

	return (
		<Dialog open={open} onClose={onClose}>
			<DialogTitle>Delete File</DialogTitle>
			<DialogContent>
				Are you sure you want to delete this file?
			</DialogContent>
			<DialogActions>
				<Button onClick={onClose}>Cancel</Button>
				<Button
					onClick={handleClickDelete}
					color="error"
					variant="outlined"
				>
					Delete
				</Button>
			</DialogActions>
		</Dialog>
	);
};

export default DeleteFileDialog;
