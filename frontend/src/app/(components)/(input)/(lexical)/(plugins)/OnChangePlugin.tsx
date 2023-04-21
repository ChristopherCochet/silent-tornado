"use client";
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
				editorState.read(() => {
					onChange(editorState);
				});
			}}
		/>
	);
}
