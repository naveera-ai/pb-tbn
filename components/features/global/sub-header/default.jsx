import React from 'react';
import { NavigationProvider } from '../county-navigation/NavigationContext';
import CountyNavigation from '../county-navigation/default';
import PublicationHeader from '../publication-header/default';
import CategoryHeader from '../category-header/default';
import { useFusionContext } from 'fusion:context';

export default function CountyHeader() {
  const { requestUri } = useFusionContext();

  let pathSegments = [];
  let isDynamicPath = false;

  if (requestUri) {
    // Remove query params
    const cleanPath = requestUri.split('?')[0];

    // Remove everything before and including `/pf/`, if present
    const pathAfterPf = cleanPath.includes('/pf/')
      ? cleanPath.split('/pf/')[1]
      : cleanPath.startsWith('/') ? cleanPath.slice(1) : cleanPath;

    pathSegments = pathAfterPf.split('/').filter(Boolean);
    isDynamicPath = pathSegments.length > 0;
  }

  return (
    <NavigationProvider>
      <div className="nav-container">
        {/* Show CountyNavigation only at root level */}
        {!isDynamicPath && <CountyNavigation />}

        {/* Show PublicationHeader when we have a county (first segment) */}
        {isDynamicPath && pathSegments.length === 1 && <PublicationHeader />}

        {/* Show CategoryHeader when we have a publication (second segment) */}
        {isDynamicPath && pathSegments.length >= 2 && <CategoryHeader />}
      </div>
    </NavigationProvider>
  );
}
