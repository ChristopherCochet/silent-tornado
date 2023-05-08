"use client";

import { $generateHtmlFromNodes } from "@lexical/html";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import Send from "@mui/icons-material/Send";
import Button from "@mui/material/Button";
import { useEffect, useState } from "react";

export default function GenerateHtmlPlugin() {
	const [editor] = useLexicalComposerContext();

	const [html, setHtml] = useState<string>("");

	useEffect(() => {
		editor.getEditorState().read(() => {
			const html = $generateHtmlFromNodes(editor, null);
			setHtml(html);
		});
	}, [html]);

	const handleClickSend = () => {
		console.log(html);
	};

	return (
		<Button
			startIcon={<Send />}
			variant="contained"
			onClick={handleClickSend}
		>
			Send Results
		</Button>
	);
}
