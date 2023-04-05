import {
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogContentText,
	DialogTitle,
} from "@mui/material";
import { ReactNode } from "react";

interface FormDialogProps {
	open: boolean;
	onClose: () => void;
	onSubmit: () => void;
	title: string;
	description?: string;
	form: ReactNode;
}

export function FormDialog(props: FormDialogProps) {
	const { open, onClose, title, description, form, onSubmit } = props;
	return (
		<Dialog open={open} onClose={onClose}>
			<form onSubmit={onSubmit}>
				<DialogTitle>{title}</DialogTitle>
				<DialogContent>
					{description && (
						<DialogContentText>{description}</DialogContentText>
					)}
					{form}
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
}
