"use client";

import { Controller } from "react-hook-form";
import LexicalRichTextInput from "./(lexical)/LexicalRichTextInput";

export function LexicalController({ control, name }) {
	return (
		<Controller
			control={control}
			name={name}
			render={({ field: { value, onChange } }) => {
				return (
					<LexicalRichTextInput
						onChange={(value) => {
							onChange(value);
						}}
						value={value}
					/>
				);
			}}
		/>
	);
}
