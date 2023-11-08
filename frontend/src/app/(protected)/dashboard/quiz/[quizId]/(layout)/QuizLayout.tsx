"use client";

import {
  DrawerLayout,
  DrawerLayoutProps,
} from "@/app/(components)/(layout)/DrawerLayout";
import { theme } from "@/app/(providers)/(styles)/theme";
import { Quiz } from "@/interfaces/Quiz";
import { User } from "@/interfaces/User";
import useMediaQuery from "@mui/material/useMediaQuery";
import Image from "next/image";
import { QuizProvider } from "../QuizContext";
import QuizSidebar, { QuizSidebarItem } from "./QuizSidebar";

export type QuizLayoutProps = Pick<
  DrawerLayoutProps<QuizSidebarItem>,
  Exclude<keyof DrawerLayoutProps<QuizSidebarItem>, "component">
> & {
  quiz: Quiz;
  me?: User;
};

const QuizLayout = (props: QuizLayoutProps) => {
  const { quiz, me, children } = props;
  const match = useMediaQuery(theme.breakpoints.up("sm"));
  const showBackgroundImage = Boolean(match && quiz?.backgroundImageUrl);

  return (
    <DrawerLayout
      {...props}
      component={QuizSidebar}
      me={me}
      menuProps={{ quiz }}
    >
      {showBackgroundImage && quiz?.backgroundImageUrl && (
        <Image
          src={quiz?.backgroundImageUrl}
          fill
          style={{
            objectFit: "cover",
            zIndex: -1,
          }}
          alt="Background image"
          quality={80}
        />
      )}
      <QuizProvider quiz={quiz}>{children}</QuizProvider>
    </DrawerLayout>
  );
};

export default QuizLayout;
