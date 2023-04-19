"use client";

import { Quiz } from "@/interfaces/Quiz";
import QuizTable from "./QuizTable";

interface Props {
	quizzes: Quiz[];
}

export const Home = (props: Props) => {
	const { quizzes } = props;

	return <QuizTable quizzes={quizzes} />;
};
