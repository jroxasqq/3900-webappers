"use client";

import { ClassroomSummary } from "@/types";
import { createContext, useContext, useState } from "react";

const AppContext = createContext<any>(undefined);

export const AppWrapper = ({ children }: { children: React.ReactNode }) => {
  const [classrooms, setClassrooms] = useState<ClassroomSummary[]>([]);
  const [role, setRole] = useState<string>("");

  return (
    <AppContext.Provider
      value={{
        classrooms,
        setClassrooms,
        role,
        setRole
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  return useContext(AppContext);
};
