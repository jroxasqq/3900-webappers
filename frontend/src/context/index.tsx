"use client";

import React, { useContext, useState } from "react";
import { createContext } from "react";

const AppContext = createContext<any>(undefined);

export const AppWrapper = ({ children } : {
    children: React.ReactNode;
}) => {
    let [classrooms, setClassrooms] = useState([]);

    return (
        <AppContext.Provider value={{
            classrooms,
            setClassrooms
        }}>
            {children}
        </AppContext.Provider>
    )
}

export const useAppContext = () => {
    return useContext(AppContext);
}