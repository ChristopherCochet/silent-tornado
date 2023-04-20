import { Slider, SliderProps } from "@mui/material";
import {
	Control,
	Controller,
	ControllerProps,
	FieldPath,
	FieldValues,
} from "react-hook-form";

export type UnnamedSliderProps = Pick<
	SliderProps,
	Exclude<keyof SliderProps, "name">
>;
export type SliderRangeControllerProps<
	TFieldValues extends FieldValues = FieldValues,
	TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> = UnnamedSliderProps & {
	name: TName;
	control: Control<TFieldValues>;
	controllerProps?: Partial<ControllerProps<TFieldValues, TName>>;
};

export function SliderRangeController(props: SliderRangeControllerProps) {
	const { control, name, controllerProps, ...rest } = props;

	return (
		<Controller
			control={control}
			name={name}
			{...controllerProps}
			render={({ field: { value, onChange } }) => {
				const [min, max] = value || [0, 0];
				const marks = [
					{ value: 0, label: "0" },
					{ value: min / 2, label: "Low" },
					{ value: (max + min) / 2, label: "Medium" },
					{ value: 100 - (100 - max) / 2, label: "High" },
					{ value: 100, label: "100" },
				];
				return (
					<Slider
						value={[min, max]}
						onChange={(e, newValue) => {
							onChange(newValue || [0, 0]);
						}}
						valueLabelDisplay="on"
						size="medium"
						marks={marks}
						{...rest}
					/>
				);
			}}
		/>
	);
}
