"use client";

import Box, { BoxProps } from "@mui/material/Box";
import { useEffect, useRef, useState } from "react";

export interface AspectRatioBoxProps extends BoxProps {
  ratio?: number;
  circular?: boolean;
  disabled?: boolean;
}

export function AspectRatioBox(props: AspectRatioBoxProps) {
  const isClient = typeof window === "object";
  const ref = useRef<HTMLDivElement>(null);
  const { ratio = 0, sx, circular, disabled, color, ...rest } = props;

  const [width, setWidth] = useState<number>(0);

  useEffect(() => {
    handleResize();
    if (!isClient) {
      return;
    }

    function handleResize() {
      if (ref && ref.current) {
        setWidth(ref.current.clientWidth);
      }
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []); // Empty array ensures that effect is only run on mount and unmount

  return (
    <Box
      ref={ref}
      sx={(theme) => ({
        height: ratio !== 0 ? width / ratio : undefined,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        borderRadius: circular ? "50%" : `${theme.shape.borderRadius}px`,
        borderColor: color,
        cursor: disabled ? "default" : "pointer",
        border: "2px dashed",
        "&:hover": {
          backgroundColor: disabled
            ? "transparent"
            : theme.palette.action.hover,
        },
      })}
      {...rest}
    />
  );
}
