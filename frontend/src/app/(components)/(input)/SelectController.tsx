"use client";

import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import OutlinedInput from "@mui/material/OutlinedInput";
import Select, { SelectProps } from "@mui/material/Select";
import {
	Control,
	Controller,
	ControllerProps,
	FieldPath,
	FieldValues,
} from "react-hook-form";

export type UnnamedSelectProps = Pick<
	SelectProps,
	Exclude<keyof SelectProps, "name">
>;
export type SelectControllerProps<
	TFieldValues extends FieldValues = FieldValues,
	TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> = UnnamedSelectProps & {
	name: TName;
	control: Control<TFieldValues>;
	controllerProps?: Partial<ControllerProps<TFieldValues, TName>>;
};

export function SelectController<
	TFieldValues extends FieldValues = FieldValues,
	TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>(props: SelectControllerProps<TFieldValues, TName>) {
	const {
		control,
		controllerProps,
		name,
		variant = "outlined",
		required,
		label,
		fullWidth,
		type,
		...rest
	} = props;

	return (
		<Controller
			name={name}
			control={control}
			{...controllerProps}
			rules={{ required: props.required }}
			render={({ field: { onChange, value } }) => (
				<FormControl
					variant={variant}
					required={required}
					fullWidth={fullWidth}
				>
					{label && (
						<InputLabel shrink variant={variant}>
							{label}
						</InputLabel>
					)}
					<Select
						label={label}
						value={value || (type === "number" ? 0 : "")}
						onChange={onChange as any}
						required={required}
						variant={variant}
						input={
							variant === "outlined" ? (
								<OutlinedInput notched label={label} />
							) : undefined
						}
						sx={{
							minWidth: "100px",
						}}
						{...rest}
					/>
				</FormControl>
			)}
		/>
	);
}
