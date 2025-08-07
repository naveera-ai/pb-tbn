import { useState } from 'react';

const useSlideOutNav = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [currentView, setCurrentView] = useState('main');
  const [selectedCounty, setSelectedCounty] = useState(null);

  const toggleNav = () => {
    if (isNavOpen) {
      closeNav();
    } else {
      openNav();
    }
  };

  const openNav = () => {
    setIsNavOpen(true);
    setCurrentView('main');
  };

  const closeNav = () => {
    setIsNavOpen(false);
    setCurrentView('main');
    setSelectedCounty(null);
  };

  const onViewChange = (viewType, county = null) => {
    setCurrentView(viewType);
    if (county) setSelectedCounty(county);
  };

  return { 
    isNavOpen, 
    currentView,
    selectedCounty,
    toggleNav, 
    openNav,
    closeNav,
    onViewChange
  };
};

export default useSlideOutNav;