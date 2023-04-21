"use client";

import { Controller } from "react-hook-form";
import LexicalRichTextInput from "./(lexical)/LexicalRichTextInput";

export function LexicalController({ control, name }) {
	return (
		<Controller
			control={control}
			name={name}
			render={({ field: { onChange, value } }) => (
				<LexicalRichTextInput
					placeholder="Please fill in the content..."
					onChange={(value) => {
						onChange(JSON.stringify(value));
					}}
					value={value}
				/>
			)}
		/>
	);
}
