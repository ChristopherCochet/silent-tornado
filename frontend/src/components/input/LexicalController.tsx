"use client";

import { CardProps } from "@mui/material/Card";
import { Controller } from "react-hook-form";
import LexicalRichTextInput from "./lexical/LexicalRichTextInput";

export type LexicalControllerProps = CardProps & {
  control: any;
  name: string;
};

export function LexicalController(props: LexicalControllerProps) {
  const { control, name, ...rest } = props;
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange } }) => {
        return (
          <LexicalRichTextInput
            {...rest}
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
