"use client";
import { useCopyToClipboard } from "@/hooks/copyToClipboard";
import ContentCopy from "@mui/icons-material/ContentCopy";
import IconButton, { type IconButtonProps } from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";

export interface CopyToClipboardButtonProps extends IconButtonProps {
	text: string;
	copyConfirmText?: string;
	tooltipTitle?: string;
}
export default function CopyToClipboardButton(
	props: CopyToClipboardButtonProps
) {
	const { text, tooltipTitle = "Copy code to clipboard", ...rest } = props;
	const copy = useCopyToClipboard();

	const handleCopyToClipboard = async () => {
		copy(text);
	};

	return (
		<Tooltip title={tooltipTitle}>
			<IconButton onClick={handleCopyToClipboard} {...rest} size="medium">
				<ContentCopy />
			</IconButton>
		</Tooltip>
	);
}
