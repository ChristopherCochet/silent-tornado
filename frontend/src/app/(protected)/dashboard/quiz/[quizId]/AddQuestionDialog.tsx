"use client";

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
	onClose: () => void;
};

const AddQuestionDialog = (props: Props) => {
	const { open, onClose } = props;

	const onSubmit = (event) => {
		event.preventDefault();
		onClose();
	};

	return (
		<Dialog open={open} onClose={onClose}>
			<form onSubmit={onSubmit}>
				<DialogTitle>Add a question</DialogTitle>
				<DialogContent>
					<DialogContentText>
						Lorem ipsum dolor sit amet, consectetur adipiscing elit.
						Sed
					</DialogContentText>
				</DialogContent>
				<DialogActions>
					<Button onClick={onClose}>Cancel</Button>
					<Button onClick={onClose} type="submit">
						Submit
					</Button>
				</DialogActions>
			</form>
		</Dialog>
	);
};

export default AddQuestionDialog;
