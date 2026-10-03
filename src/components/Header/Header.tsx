import React from 'react';
import { PromoBanner } from '../Common/PromoBanner';
import { DesktopHeader } from './DesktopHeader';
import { MobileHeader } from './MobileHeader';
import { SearchOverlay } from './SearchOverlay';

export const Header: React.FC = () => {
  return (
    <>
      <PromoBanner />
      <DesktopHeader />
      <MobileHeader />
      <SearchOverlay />
    </>
  );
};
