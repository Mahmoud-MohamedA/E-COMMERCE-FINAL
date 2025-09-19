'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';

// Defines the shape of the data and functions in our context
interface UIContextType {
  isLoading: boolean;
  activeLoaders: Set<string>;
  showLoader: (id?: string) => void;
  hideLoader: (id?: string) => void;
}

// Create the context with a default undefined value
const UIContext = createContext<UIContextType | undefined>(undefined);

// Create the Provider component
export function UIProvider({ children }: { children: ReactNode }) {
  const [activeLoaders, setActiveLoaders] = useState<Set<string>>(new Set());

  const showLoader = useCallback((id: string = 'default') => {
    setActiveLoaders(prev => new Set(prev).add(id));
  }, []);

  const hideLoader = useCallback((id: string = 'default') => {
    setActiveLoaders(prev => {
      const newSet = new Set(prev);
      newSet.delete(id);
      return newSet;
    });
  }, []);

  // Check if there are any active loaders
  const isLoading = activeLoaders.size > 0;

  // Pass the state and functions to all child components
  return (
    <UIContext.Provider value={{ isLoading, activeLoaders, showLoader, hideLoader }}>
      {children}
    </UIContext.Provider>
  );
}

// Create a custom hook for easy access
export function useUI() {
  const context = useContext(UIContext);
  if (context === undefined) {
    throw new Error('useUI must be used within a UIProvider');
  }
  return context;
}