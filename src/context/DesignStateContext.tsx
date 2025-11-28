"use client";
import { createContext, useContext, useState, ReactNode } from "react";

export type DesignState = {
  projectName: string;
  projectDescription: string;
  bodyFontSize: number[];
  headingFontSize: number[];
  spacing: {
    section: number[];
    element: number[];
    title: number[];
  };
  fontFamily: string;
  borderRadius: number[];
  primaryColor: string;
  secondaryColor: string;
  logo: string | null;
};

type DesignContextType = DesignState & {
  setDesignState: (newState: Partial<DesignState>) => void;
};

const defaultState: DesignState = {
  projectName: "",
  projectDescription: "",
  bodyFontSize: [16],
  headingFontSize: [36],
  spacing: {
    section: [3],
    element: [1.5],
    title: [0.5],
  },
  fontFamily: "Arial",
  borderRadius: [0.5],
  primaryColor: "#1C9488",
  secondaryColor: "#D61313",
  logo: null,
};

const DesignContext = createContext<DesignContextType>({
  ...defaultState,
  setDesignState: () => {
    console.warn("⚠️ setDesignState called outside provider");
  },
});

export const DesignProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<DesignState>(defaultState);

  const setDesignState = (newState: Record<string, any>) => {
    console.log(newState)
    setState((prev: DesignState) => {
      let nextState: any = { ...prev };

      for (const fullKey in newState) {
        const value = newState[fullKey];

        if (fullKey.includes(".")) {
          const keys = fullKey.split(".");
          let cur = nextState;

          for (let i = 0; i < keys.length - 1; i++) {
            const key = keys[i];

            if (typeof cur[key] !== "object" || cur[key] === null) {
              cur[key] = {};
            }
            cur = cur[key];
          }

          cur[keys[keys.length - 1]] = value;
        } else {
          nextState[fullKey] = value;
        }
      }

      return nextState as DesignState;
    });
  };

  return (
    <DesignContext.Provider value={{ ...state, setDesignState }}>
      {children}
    </DesignContext.Provider>
  );
};

export const useDesignState = () => useContext(DesignContext);
