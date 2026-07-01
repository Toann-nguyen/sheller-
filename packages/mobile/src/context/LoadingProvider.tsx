import * as React from 'react';
export type LoadingContextType = {
  isLoading: boolean;
  setLoading: (value) => void;
};

interface IProps {
  children: React.ReactNode;
}

export const useLoading = () => {
  return React.useContext(LoadingContext) as LoadingContextType;
}

export const LoadingContext = React.createContext<LoadingContextType | null>(null);
const LoadingProvider = ({ children }: IProps) => {
  const [isLoading, setLoading] = React.useState<boolean>(false);
  return <LoadingContext.Provider value={{ isLoading, setLoading }}>
    {children}
  </LoadingContext.Provider>
}
export { LoadingProvider };

