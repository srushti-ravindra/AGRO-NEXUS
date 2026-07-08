import React, { createContext, useContext, useState } from "react";

// Create Context
const AppContext = createContext();

// Custom hook to use the AppContext
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
};

// Provider Component
export const AppProvider = ({ children }) => {
  // State for storing report data from FullReport page
  const [reportData, setReportData] = useState(null);

  // State for storing metadata (cropType, area, etc.)
  const [metadata, setMetadata] = useState(null);

  // State for storing disease/pest detection results
  const [result, setResult] = useState(null);

  // State for storing drone analysis report
  const [droneReport, setDroneReport] = useState(null);

  const value = {
    reportData,
    setReportData,
    metadata,
    setMetadata,
    result,
    setResult,
    droneReport,
    setDroneReport,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContext;
