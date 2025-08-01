import React, { createContext, useContext, useEffect, useState } from 'react';
const NavigationContext = createContext(null);
import { useFusionContext } from 'fusion:context';

export function NavigationProvider({ children }) {
  const { requestUri } = useFusionContext();


    
  const parsePath = () => {
    const segments = requestUri.split('/').filter(Boolean);
    return {
      county: segments[0],
      publication: segments[1],
      category: segments[2]
    };
  };

  return (
    <NavigationContext.Provider value={{ requestUri, parsePath }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
}