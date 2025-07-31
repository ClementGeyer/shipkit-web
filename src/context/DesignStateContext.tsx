"use client";
import { createContext, useContext, useState, ReactNode } from "react";

export type DesignState = {
  bodyFontSize: string;
  headingFontSize: string;
  spacing: {
    section: string;
    element: string;
    title: string;
  };
  fontFamily: string;
  borderRadius: {
    custom: string;
  };
  colors: {
    primary: string;
    background: string;
    text: string;
  };
};

type DesignContextType = DesignState & {
  setDesignState: (newState: Partial<DesignState>) => void;
};

const defaultState: DesignState = {
  bodyFontSize: "16px",
  headingFontSize: "36px",
  spacing: {
    section: "3rem",
    element: "1.5rem",
    title: ".5rem",
  },
  fontFamily: "Arial",
  borderRadius: {
    custom: ".5rem",
  },
  colors: {
    primary: "#4A90E2",
    background: "#FFFFFF",
    text: "#000000",
  },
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
