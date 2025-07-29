"use client";
import { createContext, useContext, useState, ReactNode } from "react";

export type DesignState = {
  bodyFontSize: string;
  headingFontSize: string;
  spacing: string;
  fontFamily: string;
  borderRadius: string;
};

type DesignContextType = DesignState & {
  setDesignState: (newState: Partial<DesignState>) => void;
};

const defaultState: DesignState = {
  bodyFontSize: "16px",
  headingFontSize: "36px",
  spacing: "20px",
  fontFamily: "sans-serif",
  borderRadius: "8px",
};

const DesignContext = createContext<DesignContextType>({
  ...defaultState,
  setDesignState: () => {
    console.warn("⚠️ setDesignState called outside provider");
  },
});

export const DesignProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<DesignState>(defaultState);

  const setDesignState = (newState: Partial<DesignState>) => {
    console.log("✅ setDesignState", newState);
    setState((prev) => ({ ...prev, ...newState }));
  };

  return (
    <DesignContext.Provider value={{ ...state, setDesignState }}>
      {children}
    </DesignContext.Provider>
  );
};

export const useDesignState = () => useContext(DesignContext);
