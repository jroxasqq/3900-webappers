"use client";

import { createContext, useContext, useState } from "react";

const AppContext = createContext<any>(undefined);

export const AppWrapper = ({ children }: {
  children: React.ReactNode;
}) => {
  let [classrooms, setClassrooms] = useState([]);
  let [token, setToken] = useState('');

  return (
    <AppContext.Provider value={{
      classrooms,
      setClassrooms,
      token,
      setToken
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useAppContext = () => {
  return useContext(AppContext);
}