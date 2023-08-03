"use client";
import { Company } from "@/interfaces/Company";
import { createContext, useContext } from "react";

type CompanyContextType = {
  company: Company;
};

const CompanyContext = createContext<CompanyContextType | undefined>(undefined);

export const useCompanyContext = () => {
  const context = useContext(CompanyContext);
  if (!context) {
    throw new Error("useCompanyContext must be used within a CompanyProvider");
  }
  return context;
};

export const CompanyProvider: React.FC<{
  company: Company;
  children: React.ReactNode;
}> = ({ company, children }) => {
  return (
    <CompanyContext.Provider value={{ company }}>
      {children}
    </CompanyContext.Provider>
  );
};
