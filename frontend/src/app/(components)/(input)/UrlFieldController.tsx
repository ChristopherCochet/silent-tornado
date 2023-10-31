"use client";

import TextField, { type TextFieldProps } from "@mui/material/TextField";
import merge from "lodash/merge";
import {
  Control,
  Controller,
  ControllerProps,
  FieldPath,
  FieldValues,
  useFormState,
} from "react-hook-form";

export type UnnamedUrlFieldProps = Pick<
  TextFieldProps,
  Exclude<keyof TextFieldProps, "name">
>;

export type UrlFieldControllerProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> = UnnamedUrlFieldProps & {
  name: TName;
  control: Control<TFieldValues>;
  controllerProps?: Partial<ControllerProps<TFieldValues, TName>>;
};

export function UrlFieldController<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>(props: UrlFieldControllerProps<TFieldValues, TName>) {
  const {
    control,
    name,
    controllerProps,
    helperText,
    variant = "outlined",
    ...rest
  } = props;
  const { errors } = useFormState({ control });

  const updatedControllerProps = merge(
    {
      rules: {
        required: props.required ? "This field is required" : false,
        validate: {
          url: (value: string) => {
            if (value === "") {
              return true;
            }

            if (
              value &&
              !value?.startsWith("http://") &&
              !value?.startsWith("https://")
            ) {
              return "Url should start with http:// or https://";
            }
            const urlRegex = new RegExp(
              /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/
            );

            if (value && !urlRegex.test(value)) {
              return "Invalid url";
            }

            return true;
          },
        },
      },
    },
    controllerProps || {}
  );

  // construct the error text
  const error = Boolean((errors as any)[name]);
  const helperErrorText = error
    ? (errors as any)[name].message || ""
    : helperText;

  return (
    <Controller
      name={name as any}
      control={control}
      {...updatedControllerProps}
      render={({ field: { onChange, value } }) => (
        <TextField
          value={value || ""}
          variant={variant}
          onChange={onChange}
          error={error}
          helperText={helperErrorText}
          {...rest}
        />
      )}
    />
  );
}
