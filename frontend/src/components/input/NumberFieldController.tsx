import { FieldPath, FieldValues } from "react-hook-form";
import {
	TextFieldController,
	TextFieldControllerProps,
} from "./TextFieldController";

export type NumberFieldControllerProps<
	TFieldValues extends FieldValues = FieldValues,
	TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> = TextFieldControllerProps<TFieldValues, TName> & {
	min?: number;
	max?: number;
};

export function NumberFieldController<
	TFieldValues extends FieldValues = FieldValues,
	TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({ min, max, ...props }: NumberFieldControllerProps<TFieldValues, TName>) {
	const validate = (value: string) => {
		const num = Number(value);
		if (isNaN(num)) {
			return "Value must be a number";
		}
		if (min != null && num < min) {
			return `Value must be greater than or equal to ${min}`;
		}
		if (max != null && num > max) {
			return `Value must be less than or equal to ${max}`;
		}
		return true;
	};

	return (
		<TextFieldController
			{...props}
			type="number"
			inputProps={{
				min: min != null ? min.toString() : undefined,
				max: max != null ? max.toString() : undefined,
			}}
			controllerProps={{
				rules: {
					validate,
				},
			}}
		/>
	);
}
