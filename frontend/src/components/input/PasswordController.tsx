import {
  TextFieldController,
  TextFieldControllerProps,
} from "./TextFieldController";

export function PasswordController(props: TextFieldControllerProps) {
  const { controllerProps, ...rest } = props;

  return (
    <TextFieldController
      {...rest}
      type="password"
      controllerProps={{
        rules: {
          required: props.required ? "This field is required" : false,
        },
      }}
    />
  );
}
