"use client";

import { CodeHighlightNode, CodeNode } from "@lexical/code";
import { AutoLinkNode, LinkNode } from "@lexical/link";
import { ListItemNode, ListNode } from "@lexical/list";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import LexicalErrorBoundary from "@lexical/react/LexicalErrorBoundary";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { HeadingNode, QuoteNode } from "@lexical/rich-text";
import { TableCellNode, TableNode, TableRowNode } from "@lexical/table";
import { Placeholder } from "./LexicalRichTextInput";
import theme from "./Theme";

import { EditorState } from "lexical";
import GenerateHtmlPlugin from "./(plugins)/GenerateHtmlPlugin";
import "./styles.css";

type Props = {
	value?: EditorState;
};

const LexicalReadOnly = (props: Props) => {
	const { value } = props;

	return (
		<LexicalComposer
			initialConfig={{
				namespace: "RichTextEditor",
				...(value && {
					editorState:
						typeof value !== "string"
							? JSON.stringify(value)
							: value,
				}),
				onError(error) {
					throw error;
				},
				theme,
				editable: false,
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
			}}
		>
			<RichTextPlugin
				contentEditable={<ContentEditable />}
				placeholder={<Placeholder />}
				ErrorBoundary={LexicalErrorBoundary}
			/>
			<GenerateHtmlPlugin />
		</LexicalComposer>
	);
};

export default LexicalReadOnly;
