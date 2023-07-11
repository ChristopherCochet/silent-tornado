"use client";

import {
  DrawerLayout,
  DrawerLayoutProps,
} from "@/app/(components)/(layout)/DrawerLayout";
import { Quiz } from "@/interfaces/Quiz";
import { User } from "@/interfaces/User";
import QuizSidebar, { QuizSidebarItem } from "./QuizSidebar";

export type QuizLayoutProps = Pick<
  DrawerLayoutProps<QuizSidebarItem>,
  Exclude<keyof DrawerLayoutProps<QuizSidebarItem>, "component">
> & {
  quiz: Quiz;
  me?: User;
};

const QuizLayout = (props: QuizLayoutProps) => {
  const { quiz, me } = props;
  return (
    <DrawerLayout
      {...props}
      component={QuizSidebar}
      me={me}
      menuProps={{ quiz }}
    />
  );
};

export default QuizLayout;
