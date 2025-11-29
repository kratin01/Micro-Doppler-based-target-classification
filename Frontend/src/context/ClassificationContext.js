import React, { createContext, useState, useContext } from "react";

// Create context
const ClassificationContext = createContext();

// Provide context
export const ClassificationProvider = ({ children }) => {
  const [history, setHistory] = useState([]);

  const addToHistory = (entry) => {
    setHistory((prevHistory) => [...prevHistory, entry]);
  };

  return (
    <ClassificationContext.Provider value={{ history, addToHistory }}>
      {children}
    </ClassificationContext.Provider>
  );
};

// Hook to use context
export const useClassification = () => useContext(ClassificationContext);
