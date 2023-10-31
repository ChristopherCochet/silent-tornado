"use client";
import {
  TextFieldController,
  TextFieldControllerProps,
} from "./TextFieldController";

export function EmailAddressController(props: TextFieldControllerProps) {
  const { controllerProps, ...rest } = props;

  return (
    <TextFieldController
      {...rest}
      controllerProps={{
        rules: {
          required: props.required ? "This field is required" : false,
          pattern: {
            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
            message: "You must enter a valid email address",
          },
        },
      }}
    />
  );
}
