"use client";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Paper, { PaperProps } from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import isString from "lodash/isString";
import { ReactNode } from "react";

export interface PageHeaderProps extends PaperProps {
  loading?: boolean;
  index?: number;
  title?: string;
  description?: string | ReactNode;
}

const PageHeader = (props: PageHeaderProps) => {
  const {
    loading,
    index,
    title,
    description,
    variant = "outlined",
    square = true,
    className,
    ...rest
  } = props;

  return (
    <Paper
      sx={{
        position: "relative",
        padding: 1,
        paddingLeft: 2.5,
        width: "100%",
      }}
      {...rest}
    >
      <Grid
        container
        direction="row"
        justifyContent="space-between"
        wrap="nowrap"
      >
        <Grid item sx={{ flexGrow: 1 }}>
          {index && (
            <Box
              sx={{
                position: "absolute",
                top: "50%",
                transform: "translateY(-50%)",
                left: "12px",
                fontSize: "80px",
                color: (theme) => theme.palette.grey[500],
                opacity: 0.2,
                WebkitTextStroke: (theme) =>
                  `1px ${
                    theme.palette.mode === "light"
                      ? theme.palette.grey[600]
                      : theme.palette.grey[400]
                  }`,
              }}
            >
              {index}
            </Box>
          )}
          {title && <Typography variant="h4">{title}</Typography>}
          {description && isString(description) && (
            <Typography sx={{ color: (theme) => theme.palette.grey[600] }}>
              {description}
            </Typography>
          )}
          {!isString(description) && <Box>{description}</Box>}
        </Grid>
      </Grid>
      <Box
        sx={{
          position: "absolute",
          width: "6px",
          height: "100%",
          top: 0,
          left: 0,
          backgroundColor: "secondary.main",
          borderRadius: (theme) =>
            `${theme.shape.borderRadius}px 0 0 ${theme.shape.borderRadius}px`,
        }}
      />
    </Paper>
  );
};

export default PageHeader;
