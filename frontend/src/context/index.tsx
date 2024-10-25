"use client";

import { ClassroomSummary } from "@/types";
import { createContext, useContext, useState } from "react";

const AppContext = createContext<any>(undefined);

export const AppWrapper = ({ children }: { children: React.ReactNode }) => {
  const [classrooms, setClassrooms] = useState<ClassroomSummary[]>([]);

  return (
    <AppContext.Provider
      value={{
        classrooms,
        setClassrooms,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  return useContext(AppContext);
};
