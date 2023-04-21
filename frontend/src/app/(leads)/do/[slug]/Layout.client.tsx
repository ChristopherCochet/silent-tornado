"use client";

import { CircledNumberIcon } from "@/app/(components)/CircledNumberIcon";
import DrawerLayout from "@/app/(components)/DrawerLayout";
import { Quiz } from "@/interfaces/Quiz";
import { ReactNode } from "react";

type Props = {
	children: ReactNode;
	quiz: Quiz;
};

const Layout = (props: Props) => {
	const { children, quiz } = props;

	const { questions = [] } = quiz;

	const options = questions.map((question, index) => {
		return {
			title: `Question ${index + 1}`,
			url: `/leads/do/${quiz.slug}?questionId=${question.id}`,
			icon: <CircledNumberIcon index={index + 1} />,
		};
	});

	return <DrawerLayout options={options}>{children}</DrawerLayout>;
};

export default Layout;
