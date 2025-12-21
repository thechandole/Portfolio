import * as React from "react";
import { useIsMobile } from "../hooks/useIsMobile";


type DeviceContextType = {
  isMobile: boolean;
};

const DeviceContext = React.createContext<DeviceContextType | null>(null);

export function DeviceProvider({ children }: { children: React.ReactNode }) {
  const isMobile = useIsMobile();

  return (
    <DeviceContext.Provider value={{ isMobile }}>
      {children}
    </DeviceContext.Provider>
  );
}

export function useDevice() {
  const context = React.useContext(DeviceContext);
  if (!context) {
    throw new Error("useDevice must be used inside DeviceProvider");
  }
  return context;
}
