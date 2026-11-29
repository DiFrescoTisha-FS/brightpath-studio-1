/**
 * Full-page background artwork shared by the Portfolio (`/portfolio`) and
 * Social Media Content (`/social-media`) pages. Single source of truth: both
 * pages import these URLs so they can't drift apart.
 *
 * Each page swaps the `mobile` image below 768px and the `desktop` image from
 * 768px up, picks the set by theme, and applies
 * `bg-cover bg-center bg-no-repeat md:bg-fixed` (fixed attachment is
 * desktop-only because it doesn't work on iOS Safari).
 *
 * The artwork is shown unveiled — no overlays, gradients, opacity or filters
 * on top of it.
 */
export const PORTFOLIO_BACKGROUNDS = {
  light: {
    desktop: 'https://res.cloudinary.com/djqw1de3s/image/upload/brightpath/background-images/brightpath-compass-light-desktop-warm_rhzuza',
    mobile: 'https://res.cloudinary.com/djqw1de3s/image/upload/brightpath/background-images/E163A136-43C0-4F7A-A3BC-D9F60A029A6E_nonghd',
  },
  dark: {
    desktop: 'https://res.cloudinary.com/djqw1de3s/image/upload/brightpath/background-images/A8DC3DBB-E83E-4F6D-8BE0-EB82145DF29A_cyrlwi',
    mobile: 'https://res.cloudinary.com/djqw1de3s/image/upload/brightpath/background-images/786F78DB-EC9D-478E-9F21-52905E7BEB81_rsel8f',
  },
} as const;
