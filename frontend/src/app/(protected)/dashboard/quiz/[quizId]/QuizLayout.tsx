"use client";

import {
	DrawerLayout,
	DrawerLayoutProps,
} from "@/app/(components)/(layout)/DrawerLayout";
import { Quiz } from "@/interfaces/Quiz";
import QuizSidebar, { QuizSidebarItem } from "./QuizSidebar";

export type QuizLayoutProps = Pick<
	DrawerLayoutProps<QuizSidebarItem>,
	Exclude<keyof DrawerLayoutProps<QuizSidebarItem>, "component">
> & {
	quiz: Quiz;
};

const QuizLayout = (props: QuizLayoutProps) => {
	const { quiz } = props;
	return (
		<DrawerLayout {...props} component={QuizSidebar} menuProps={{ quiz }} />
	);
};

export default QuizLayout;
