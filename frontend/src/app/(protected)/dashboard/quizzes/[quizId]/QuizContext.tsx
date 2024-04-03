"use client";
import { Quiz } from "@/interfaces/Quiz";
import { createContext, useContext } from "react";

type QuizContextType = {
  quiz: Quiz;
};

const QuizContext = createContext<QuizContextType | undefined>(undefined);

export const useQuizContext = () => {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error("useQuizContext must be used within a QuizProvider");
  }
  return context;
};

export const QuizProvider: React.FC<{
  quiz: Quiz;
  children: React.ReactNode;
}> = ({ quiz, children }) => {
  return (
    <QuizContext.Provider value={{ quiz }}>{children}</QuizContext.Provider>
  );
};
