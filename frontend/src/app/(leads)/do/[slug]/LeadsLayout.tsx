"use client";

import { theme } from "@/components/providers/styles/theme";
import { Quiz } from "@/interfaces/Quiz";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import useMediaQuery from "@mui/material/useMediaQuery";
import Image from "next/image";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  quiz: Quiz;
};

const LeadsLayout = (props: Props) => {
  const { children, quiz } = props;

  const match = useMediaQuery(theme.breakpoints.up("sm"));
  const showBackgroundImage = Boolean(match && quiz?.backgroundImageUrl);
  return (
    <Box
      sx={{
        height: "100vh",
        backgroundColor: showBackgroundImage
          ? "transparent"
          : "background.default",
        position: "static",
      }}
    >
      {showBackgroundImage && (
        <Image
          src={quiz?.backgroundImageUrl!}
          fill
          style={{
            objectFit: "cover",
            zIndex: -1,
          }}
          alt="Background image"
          quality={70}
        />
      )}
      <Container
        sx={{
          py: 8,
          display: "flex",
          justifyContent: "center",
        }}
        disableGutters
      >
        {children}
      </Container>
    </Box>
  );
};

export default LeadsLayout;
