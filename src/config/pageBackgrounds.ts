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
    mobile: 'https://res.cloudinary.com/djqw1de3s/image/upload/v1796012082/brightpath/background-images/BrightPath-Compass-Light-Mobile_rf6uvt',
  },
  dark: {
    desktop: 'https://res.cloudinary.com/djqw1de3s/image/upload/brightpath/background-images/A8DC3DBB-E83E-4F6D-8BE0-EB82145DF29A_cyrlwi',
    mobile: 'https://res.cloudinary.com/djqw1de3s/image/upload/brightpath/background-images/786F78DB-EC9D-478E-9F21-52905E7BEB81_rsel8f',
  },
} as const;

/**
 * Contact page background artwork (moved here from ContactPage.tsx so the
 * newsletter band can share it). The page applies it like the Portfolio art:
 * the `mobile` image below 768px, `desktop` from 768px, `bg-cover bg-center
 * md:bg-fixed`.
 *
 * In light mode the newsletter band on /contact shows the same `desktop` image
 * with the same cover/centre/fixed treatment on fine-pointer screens from
 * 768px, so page and band read as one continuous canvas instead of the
 * lighthouse restarting (see `.newsletter-band--contact` in globals.css).
 * Versioned URLs as before; the light desktop is the owner's champagne
 * lighthouse.
 */
export const CONTACT_BACKGROUNDS = {
  light: {
    desktop: 'https://res.cloudinary.com/djqw1de3s/image/upload/v1795973043/brightpath/background-images/Lighthouse_recolred_resized_kqoevq',
    mobile: 'https://res.cloudinary.com/djqw1de3s/image/upload/v1796011657/brightpath/background-images/brightpath-lighthouse-light-mobile-warm_ipomvx',
  },
  dark: {
    desktop: 'https://res.cloudinary.com/djqw1de3s/image/upload/v1779684835/brightpath/background-images/39D0F6A1-1E44-47D3-AF62-76DA60A068D2_vrt9t4.png',
    mobile: 'https://res.cloudinary.com/djqw1de3s/image/upload/v1779711137/brightpath/background-images/775767A6-F757-46B8-BEDB-07E2CAFAE02A_tzca8a.png',
  },
} as const;
