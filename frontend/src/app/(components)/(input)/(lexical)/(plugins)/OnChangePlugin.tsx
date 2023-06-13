"use client";
import { $generateHtmlFromNodes } from "@lexical/html";
import { OnChangePlugin as LexicalOnchangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { EditorState, LexicalEditor } from "lexical";

interface onChangePluginProps {
	onChange: (...event: any[]) => void;
}

export default function OnChangePlugin({
	onChange,
}: onChangePluginProps): JSX.Element {
	return (
		<LexicalOnchangePlugin
			onChange={(editorState: EditorState, editor: LexicalEditor) => {
				console.log("change");
				editorState.read(() => {
					const htmlString = $generateHtmlFromNodes(editor, null);
					onChange(htmlString);
				});
			}}
			ignoreHistoryMergeTagChange={true}
			ignoreSelectionChange={true}
		/>
	);
}
