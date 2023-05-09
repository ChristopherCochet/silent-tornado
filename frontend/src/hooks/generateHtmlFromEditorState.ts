"use client";

import { CodeHighlightNode, CodeNode } from "@lexical/code";
import { createHeadlessEditor } from "@lexical/headless";
import { $generateHtmlFromNodes } from "@lexical/html";
import { AutoLinkNode, LinkNode } from "@lexical/link";
import { ListItemNode, ListNode } from "@lexical/list";
import { HeadingNode, QuoteNode } from "@lexical/rich-text";
import { TableCellNode, TableNode, TableRowNode } from "@lexical/table";
import { useEffect, useState } from "react";

export const useGenerateHtmlFromEditorState = (editorStateString: string) => {
	const editor = createHeadlessEditor({
		nodes: [
			HeadingNode,
			ListNode,
			ListItemNode,
			QuoteNode,
			CodeNode,
			CodeHighlightNode,
			TableNode,
			TableCellNode,
			TableRowNode,
			AutoLinkNode,
			LinkNode,
		],
		onError: () => {},
	});
	const [html, setHtml] = useState<string>("");

	editor.setEditorState(editor.parseEditorState(editorStateString));

	useEffect(() => {
		editor.getEditorState().read(() => {
			setHtml($generateHtmlFromNodes(editor, null));
		});
	}, [html]);

	return html;
};
