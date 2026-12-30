'use client';

import { useAppStore } from '@/store/appStore';

export const ThemeAwareLogo = () => {
  const theme = useAppStore((state) => state.theme);
  
  // Choose the logo based on the current theme
  const logoSrc = theme === 'dark'
    ? '/images/brightpath-logo-dark.webp' // This is the light-colored logo for the dark theme background
    : '/images/brightpath-logo-light.webp';  // This is the dark-colored logo for the light theme background
  
  // Each file's own pixel size, so the browser reserves the box before the image loads (no
  // layout shift). CSS still sets the rendered size: h-16 (64px) by the file's aspect ratio.
  const [width, height] = theme === 'dark' ? [439, 262] : [536, 320];

  const altText = "BrightPath Web Studio Logo";

  return (
    <img src={logoSrc} alt={altText} width={width} height={height} className="h-16 w-auto" />
  );
};