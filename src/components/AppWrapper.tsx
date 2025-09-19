'use client';

import { useUI } from '@/context/UIContext';
import GlobalLoader from './GlobalLoader';
import { NavigationEvents } from './NavigationEvents';

export default function AppWrapper({ children }: { children: React.ReactNode }) {
  const { isLoading } = useUI();

  return (
    <>
      {/* Navigation events handler */}
      <NavigationEvents />
      
      {/* Global loader - will show when any loader is active */}
      <GlobalLoader isVisible={isLoading} />
      
      <main>
        {children}
      </main>
    </>
  );
}