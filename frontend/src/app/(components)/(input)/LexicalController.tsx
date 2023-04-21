"use client";

import { Controller } from "react-hook-form";
import LexicalRichTextInput from "./(lexical)/LexicalRichTextInput";

export function LexicalController({ control, fieldName }) {
	return (
		<Controller
			control={control}
			name={`${fieldName}.payload.content`}
			render={({ field: fieldContent }) => (
				<Controller
					control={control}
					name={`${fieldName}.payload.editorState`}
					render={({ field: fieldEditorState }) => (
						<LexicalRichTextInput
							placeholder="Please fill in the content..."
							onChange={(value) => {
								fieldEditorState.onChange(value.editorState);
								fieldContent.onChange(value.content);
							}}
							value={fieldEditorState.value}
						/>
					)}
				/>
			)}
		/>
	);
}
