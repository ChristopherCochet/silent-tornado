"use client";

import TextField from "@mui/material/TextField";
import merge from "lodash/merge";
import { useState } from "react";
import { Controller } from "react-hook-form";
import { TextFieldControllerProps } from "./TextFieldController";

interface NumberFieldControllerProps extends TextFieldControllerProps {
  min?: number;
  max?: number;
}

export function NumberFieldController(props: NumberFieldControllerProps) {
  const {
    control,
    name,
    controllerProps,
    helperText,
    max = 100,
    min = 0,
    variant = "outlined",
    ...rest
  } = props;
  const [stringValue, setStringValue] = useState("");

  const updatedControllerProps = merge(
    {
      rules: {
        required: props.required ? "This field is required" : false,
        validate: {
          isNumber: (value: number) => !isNaN(value) || "Invalid number",
        },
        min: {
          value: min,
          message: `Must be at least ${min}`,
        },
        max: {
          value: max,
          message: `Must be at most ${max}`,
        },
      },
    },
    controllerProps || {}
  );

  return (
    <Controller
      name={name}
      control={control}
      {...updatedControllerProps}
      render={({
        field: { onChange, value },
        fieldState: { isDirty, error },
      }) => {
        // construct the error text
        const helperErrorText = Boolean(error)
          ? error?.message || ""
          : helperText;

        let renderedStringValue = stringValue;
        if (!isDirty && stringValue === "") {
          renderedStringValue = value === null ? "" : String(value);
        }
        return (
          <TextField
            variant={variant}
            error={Boolean(error)}
            helperText={helperErrorText}
            value={renderedStringValue}
            type="number"
            onChange={(evt) => {
              setStringValue(evt.target.value || "");
              const val =
                evt.target.value !== "" ? Number(evt.target.value || "") : null;
              onChange({
                target: {
                  value: val,
                },
              });
            }}
            {...rest}
          />
        );
      }}
    />
  );
}
