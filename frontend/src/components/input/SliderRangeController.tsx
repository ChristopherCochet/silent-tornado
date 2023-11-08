"use client";
import { theme } from "@/components/providers/styles/theme";
import { type Mark } from "@mui/base/useSlider";
import Slider, { type SliderProps } from "@mui/material/Slider";
import useMediaQuery from "@mui/material/useMediaQuery";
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
const minDistance = 10;

export function SliderRangeController(props: SliderRangeControllerProps) {
  const { control, name, controllerProps, ...rest } = props;

  const match = useMediaQuery(theme.breakpoints.up("sm"));

  return (
    <Controller
      control={control}
      name={name}
      {...controllerProps}
      render={({ field: { value, onChange } }) => {
        const [min, max] = value || [0, 0];
        const marks: Mark[] = [
          { value: 0, label: "0%" },
          { value: min / 3, label: "Low" },
          { value: min, label: `${min}%` },
          ...(min !== max
            ? [
                {
                  value: (max + min) / 2,
                  label: "Medium",
                },
              ]
            : []),
          { value: 100 - (100 - max) / 2, label: "High" },
          { value: max, label: `${max}%` },
          { value: 100, label: "100%" },
        ];
        return (
          <Slider
            value={[min, max]}
            onChange={(e, newValue, activeThumb) => {
              // Prevents the slider from being dragged past the other thumb
              if (!Array.isArray(newValue)) {
                return;
              }

              if (activeThumb === 0) {
                onChange([Math.min(newValue[0], max - minDistance), max]);
              } else {
                onChange([min, Math.max(newValue[1], min + minDistance)]);
              }

              // Prevents the slider from going to the minimum and maximum values
              if (newValue[0] === 0 && newValue[1] === 100) {
                return;
              }

              if (newValue[0] === 0) {
                onChange([minDistance, newValue[1]]);
              }

              if (newValue[1] === 100) {
                onChange([newValue[0], 100 - minDistance]);
              }
            }}
            valueLabelDisplay="auto"
            valueLabelFormat={(value) => `${value}%`}
            size={match ? "medium" : "small"}
            marks={marks}
            disableSwap
            {...rest}
          />
        );
      }}
    />
  );
}
