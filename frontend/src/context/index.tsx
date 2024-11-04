"use client";

import { ClassroomSummary } from "@/types";
import { createContext, useContext, useState } from "react";

type AppContextType = {
  classrooms: ClassroomSummary[];
  setClassrooms: (_: ClassroomSummary[]) => void;
  role: string;
  setRole: (_: string) => void;
};

const AppContext = createContext<AppContextType>({
  classrooms: [],
  setClassrooms: () => {},
  role: "",
  setRole: () => {}
});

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
