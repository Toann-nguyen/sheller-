import * as React from 'react';
export type LoadingContextType = {
  isLoading: boolean;
  setLoading: (value) => void;
};


export const LoadingContext = React.createContext<LoadingContextType | null>(null);
const LoadingProvider: React.FC<React.ReactNode> = ({ children }: any) => {
  const [isLoading, setLoading] = React.useState<boolean>(false);
  return <LoadingContext.Provider value={{ isLoading, setLoading }}>
    {children}
  </LoadingContext.Provider>
}
export { LoadingProvider };

