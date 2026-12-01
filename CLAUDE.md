# BrightPath Web Studio - Project Context

## Resume Here (updated December 1, 2026 — PRs #39 and #40 released; The BrightPath Update is live)

**Current focus:** subscriber acquisition and preparing the **inaugural edition** of The
BrightPath Update (MailerLite). No application changes are planned for this phase. Each item in
"Outstanding maintenance" below is picked up individually, in its own session, with approval.

- **Newsletter status: LIVE in production** since **Nov 26, 2026, 03:12 UTC**.
  - Activated by setting `NEWSLETTER_ENABLED` and `VITE_NEWSLETTER_ENABLED` to `true` in the
    **Production context only**, followed by one production deploy (`6b07a38f…`).
  - Before activating, the production group was confirmed as **BrightPath Updates** (`…5756`),
    not TEST (`…8041`). The ID has been unchanged since Oct 23, and both earlier production
    signups landed in BrightPath Updates.
  - **Final manual subscription test: passed** (owner-reported, after activation). It used a
    genuinely new address through the live footer form. The details are in
    `NEWSLETTER-SETUP.md`, "Test log".
  - **Welcome email redesigned** by the owner on **Nov 27, 2026**:
    - custom HTML in MailerLite's Code block; cream `#FAF7F2`, navy `#1B2845`, deep gold
      `#846300`, Lato body type;
    - a gold star divider and an "Explore BrightPath" button;
    - preheader: "Your journey to a brighter digital presence starts here.";
    - desktop and mobile previews reviewed and approved;
    - the "Simple welcome email" automation was reactivated and confirmed **active** on joining
      BrightPath Updates.
  - **Welcome email verified** (test email, about 11:42 AM ET, Nov 27):
    - sender and reply-to `contact@brightpathwebstudio.org`; SPF and DKIM PASS;
    - mailing address and the footer's subscription explanation;
    - the Explore BrightPath, Facebook, LinkedIn and view-in-browser links (the owner clicked
      each one);
    - **still unverified:** DMARC (not reported), and whether the unsubscribe link works live
      (only the placeholder was seen in the test email).
  - Real subscribers are being invited. **Never create, delete or edit subscribers** during
    verification. Probe the endpoint only with a malformed request: a 400 means it's on, a 503
    means it's off.
- **Production now** (verified Dec 1, 2026, after PRs #39 and #40):
  - `main` = `5f7ee52` (merge of PR #40, which includes PR #39's merge `c4f3b4a`), plus this
    release-record docs PR, merged with `[skip netlify]` so it builds nothing.
  - The live deploy is **`6b0e354ef3150e32717760ca`**, built from `5f7ee52` and published
    2026-12-01 02:48:24 UTC. It is the **current known-good production deploy** (newsletter
    subscriptions enabled). Verified on production, Dec 1 (Chromium unless noted):
    - **Homepage testimonials (PR #39):** from 768px the three cards' photos, stars, quotes,
      "Read more", names and bylines line up (0px spread) in both themes at 768/1024/1440;
      390 keeps the single column; card heights unchanged (441/608/491/412). Reviews page: 3
      featured (Bridget, Marlene, Robin full width from 1024), real WordPress data only (the
      preview fixture is gone); `/api/reviews` 157 order 3, 139 order 1, 122 order 2.
    - **Services flip cards (PR #40, item 34):** 230/230 Chromium checks (emulated iPhone touch,
      mouse hover/click/leave, keyboard, CTA, reduced motion, all six cards, both themes) and
      328/328 in Playwright WebKit 18.2 (iPhone 13 and iPad emulation, including quick double
      taps and the visibility of only the shown face). **Simulated only**; the owner tested the
      preview on a physical iPhone before approving.
    - **Services hero (PR #40):** light photo served as AVIF 57 KB (one download in WebKit and
      Chromium); dark unchanged apart from the softer CSS fade below 1024px.
    - **Contrast:** homepage testimonials 0 failures (56 per theme); Services flip fronts and
      hero 0 real failures (the eyebrow reading is the known artefact in item 35).
    - 12 routes × light/dark × 390/768/1440 (72 loads) against the previous production
      (`6b0dc734…`, measured the same evening): every status (200), page height, `h1`,
      newsletter band, separator and console entry unchanged (only the known `fetchPriority`
      warning on `/social-media`, item 12). Pixel changes only where expected: the Services hero
      (light photo; dark fade at 390/768) plus known decode noise (Portfolio, Reviews, 3px on
      the homepage).
    - Newsletter function 400 to a malformed request; newsletter and contact forms submitted
      empty in both themes: validation shown, **no request reached either API**, no subscriber
      touched. `/review` still 301 → `/reviews`.
  - **Previous known-good:** `6b0e3309e24efbc38a91e4d1` (`c4f3b4a`, PR #39 only, published
    2026-12-01 02:38:47 UTC; homepage alignment checked on the PR #40 preview built on it).
  - **Older known-good:** `6b0dc7348f93d598e14a0442` (`08730bc`, PR #37, published
    2026-11-30 18:58:43 UTC), verified Nov 30 (72 loads), and with Robin's review after its
    publication.
  - **Older known-good:** `6b0d91711c21df357bd5b7ed` (`a35b0bf`, PR #35, published
    15:09:20 UTC), verified Nov 30 (the Services hero, 72 loads).
  - **Older known-good:** `6b0d32facb3023bdb956ab9c` (`3f97d81`, PR #33, published
    08:26:08 UTC). It was verified Nov 30: all ten Dale Tiffany reels, and 72 loads matching
    `6b0d1e8f…`.
  - **Older known-good:** `6b0d1e8f1c22bd40c61f193a` (`d3ec739`, PR #31, published 06:59:08
    UTC), verified Nov 30 across 72 loads (identical to the PR #31 preview).
  - Flags `true` in **Production only**. Production group: BrightPath Updates (`…5756`). Deploy
    previews: TEST group (`…8041`), also with flags `true`, so a PR preview's footer form
    subscribes into **TEST**. Never use a real or final-test address on a preview.
  - **Rollback targets** (`NEWSLETTER-SETUP.md`, "Rollback at any time"):
    - **immediate:** a problem with PR #40 (flip cards, Services hero photo), newsletter staying
      on → republish **`6b0e3309e24efbc38a91e4d1`** (`c4f3b4a`, PR #39 only: hover-only flip
      cards and the previous hero come back);
    - a problem with PR #39 as well → republish `6b0dc7348f93d598e14a0442` (`08730bc`, PR #37;
      the homepage "Read more" links unaligned again; Robin stays featured, since that's
      WordPress data);
    - before the testimonial release (PR #37) → republish `6b0d91711c21df357bd5b7ed`
      (`a35b0bf`, PR #35; the old review cards come back, and Robin shows among the regular
      cards). WordPress data is untouched by any rollback;
    - **hero photo only:** the previous light photo is still in the repo
      (`public/images/lighthouse-hero-light.webp`); restoring it is a code change (the `<img>`
      `src` and the light mask/scrim rules in `globals.css`), not a deploy rollback;
    - before the Services hero corrections (PR #35) → republish `6b0d32facb3023bdb956ab9c`
      (`3f97d81`, PR #33);
    - before the Dale Tiffany reel refresh (PR #33) → republish `6b0d1e8f1c22bd40c61f193a`
      (`d3ec739`, PR #31; the old reels and thumbnails come back);
    - before the champagne release (PR #31) → republish `6b09c7be81d23d577cc9be3c`
      (`0047d2e`);
    - older newsletter-enabled fallback (before the Reviews fix) → republish
      `6b07a38fd4a87a8d14616ced` (`42b847e`). It brings back the mobile `/review` 404 and
      removes the 301;
    - emergency: turn subscriptions **off** → republish `6b07a2691286132cf6f47cc2` (`42b847e`,
      built with the flags unset), **and** blank both Production flags so a later build can't
      turn them back on.
  - Replace these IDs only after a newer production deploy has been verified.
  - **Docs-only merges:** put `[skip netlify]` in the merge commit message, so production stays
    on the verified deploy. Confirmed working on this site on Nov 27.
  - **Post-release cleanup procedure** (owner-approved, first run Nov 30, 2026 after PR #31).
    Run it only after production is verified and the release-record docs PR is merged:
    1. Confirm local `main` = `origin/main`, and production is still on the verified deploy.
    2. Delete the merged feature and docs branches, locally and on GitHub (only if
       `git branch --merged main` lists them), then `git fetch --prune`.
    3. Stop this work's dev/preview servers (`vite`, `vite preview`, `netlify dev`) and any
       automated (Puppeteer/headless Chrome) browsers. Leave the owner's own processes alone.
    4. Delete temporary test scripts, screenshots and mockups from the session scratchpad,
       keeping evidence still needed by open register items, and remove local build output
       only if it isn't tracked.
    5. **Never touch:** original artwork and Photoshop files, Cloudinary assets, `.env*`
       files, unrelated branches, existing stashes. iCloud conflict copies are removed only
       one at a time, with explicit approval and a byte-for-byte check against the original.
    6. Confirm a clean working tree and record the outcome in the auto-memory state file.
- **Shipped Nov 25–27, 2026:**
  - **PR #27** (`42b847e`):
    - Facebook and LinkedIn business links: footer icon row, Contact page "Follow BrightPath",
      `index.html` JSON-LD `sameAs`, `BUSINESS.social`;
    - the Contact page **surface-based gold** (see "Surface-based gold");
    - the launch docs.
  - **Newsletter activation:** the Nov 26 production deploy `6b07a38f…`.
  - **PR #28** (`0047d2e`):
    - the mobile Reviews link pointed to `/review` from Jan 23, 2026 (`40fa508` renamed the
      route but updated only the desktop link); it now points to `/reviews`;
    - a forced 301 `/review` → `/reviews` in `netlify.toml`;
    - `tests/navigation-routes.test.js` (121 tests in total).
  - **PR #29** (`b7526f6`): rollback docs.
- **Shipped Nov 30, 2026: PR #31** (`d3ec739`, deploy `6b0d1e8f…`): Social Media artwork;
  the champagne light palette, phases 1–4 (register items 27–29); listing cards and aligned
  buttons; Contact continuity; 6px buttons and inputs; the BEFORE badge; Reviews and footer
  accessibility fixes (item 28). Owner-approved Nov 30.
- **Shipped Nov 30, 2026: PR #33** (`3f97d81`, deploy `6b0d32fa…`): the Dale Tiffany reel
  refresh (item 31, complete). Ten new reels, each with an owner-approved still generated by
  Cloudinary from its own versioned video (`buildCloudinaryVideoStillUrl`), plus 6 tests
  (127 total).
- **Shipped Dec 1, 2026: PR #39** (`c4f3b4a`, deploy `6b0e3309…`): homepage testimonial row
  alignment (CSS subgrid from 768px, `alignRows` on `ReviewCard`, flex fallback under
  `@supports`) and removal of the `?reviews-preview` fixture (its test replaced by one built
  on Robin's published post 157; 146 tests).
- **Shipped Dec 1, 2026: PR #40** (`5f7ee52`, deploy `6b0e354e…`): item 34, the Services
  phase flip cards (complete; details in item 34), plus the Services hero photo refinements
  (item 35, "Follow-up, Dec 1").
- **Shipped Nov 30, 2026: PR #37** (`08730bc`, deploy `6b0dc734…`): the testimonial
  improvements (items 32–33): paragraph-preserving text, the ACF featured flag and display
  order, an optional heading, unrated support, off-white featured cards with upright text, a
  three-card homepage. Robin Walsh's review was published by the owner on Nov 30 (post 157;
  `review_date` 18/05/2026) and verified on production.
- **Shipped Nov 30, 2026: PR #35** (`a35b0bf`, deploy `6b0d9171…`): the Services hero
  corrections (item 35, complete). Below 1024px the lighthouse band follows the copy and shows
  the whole lighthouse. On desktop the finial clears the header by 26px or more: in light at
  every size, and in dark on shorter heroes. CSS only.
- **Newsletter rules that still apply:**
  - **Delete only Unconfirmed subscribers.** A Deleted Active subscriber who is submitted again
    is restored as Active, with **no** double opt-in. To take someone off the list, remove them
    from the group; for erasure, use **Forget**.
  - Never import contacts without opt-in.
  - Campaign tracking: opens and clicks **on**, Google Analytics **off**. Set this on **each**
    campaign.
  - The function never sends `status` to MailerLite, and never writes to an address MailerLite
    already knows.
- **Owner decisions still in force:**
  - **TEST environment and token retained** (Nov 27). The long-term testing strategy will be
    decided separately;
  - Turnstile deferred;
  - the custom 404 page deferred;
  - the site-wide gradient review deferred;
  - personal GitHub/LinkedIn on About stay as they are;
  - fresh-branch + PR workflow, and never merge without approval.
- **Business priorities (Nov 27, 2026):**
  - personalized subscriber invitations are underway;
  - the newsletter announcement graphic is finished;
  - the inaugural edition features **Angel City Massage**;
  - proposed send date **December 1, 2026**, pending the owner's final approval.
- **Environment note.** The repo lives on the iCloud-synced Desktop, set to **Keep Downloaded**
  (Nov 25). If the CLI looks hung, check for offloaded files first (see auto-memory
  `icloud-desktop-offloading.md`).
- **WordPress CMS (production):** `https://cms.brightpathwebstudio.org/wp-admin/`, hosted in
  **mytCreative's GoHighLevel account** (not the owner's personal Hostinger account). Its REST
  API shows the LeadConnector (GoHighLevel) plugin namespace. Netlify's `WORDPRESS_API_URL`
  reads this site. The Hostinger site `darkslategray-leopard-413935.hostingersite.com` is a
  separate, older installation, not production (item 33).
- Fuller running log: the Claude auto-memory file `brightpath-state-2026-10.md`.
- **Current task: none in progress.** PRs #39 and #40 are released and verified (Dec 1, 2026);
  the production verification report awaits the owner's approval. **Next, only with the
  owner's approval:** the Dale Tiffany reel replacement (owner, Dec 1, 2026), then the **Case
  Study Visual Refresh** (item 30, which also carries the case-study player accessibility
  fixes listed there). Items 31, 33, 34 and 35 are **complete**.

### Outstanding maintenance (each is its own future session; nothing here is approved yet)

Newsletter and email:
1. **Finish the email checks.** The welcome email was verified on Nov 27 (sender, reply-to,
   SPF, DKIM, footer, links). Still open:
   - the **confirmation** email's sender, content and PO Box footer, and the thank-you page;
   - **DMARC** (not reported);
   - a **live unsubscribe** test, which must not use a real subscriber.

   See `NEWSLETTER-SETUP.md`, "Remaining checks".
2. **Welcome automation re-entry setting**: a read-only check in MailerLite.
3. **Owner test accounts in BrightPath Updates.** There are two Active ones (Oct 27, and the
   Nov 16 restore), plus the final-test address. Decide before the first send whether they stay
   as seed copies or are **removed from the group** (never Deleted).
4. **TEST environment strategy.** It's retained for now. The options to weigh:
   - keep it as is: previews subscribe into TEST;
   - turn the preview flags off;
   - revoke the TEST token.

   Don't Delete Active TEST subscribers.
5. **Abuse protection** (Turnstile or Netlify rate-limit rules). The current rate limits are
   per instance and best-effort, and double opt-in is the main safeguard.
6. **Monthly maintenance** (`NEWSLETTER-SETUP.md`): Delete only signups that have stayed
   Unconfirmed for over 30 days. The first run is due late December 2026.

Site:

7. **Custom 404 page.** Unknown URLs show React Router's developer error screen, because
   `src/main.tsx` has no `errorElement` or catch-all. Netlify still answers HTTP 200 for them
   (soft 404).
8. **Site-wide gradient accessibility review.** About 60 legacy-gradient headings remain
   outside the Contact page, and many fail on light surfaces. The plan is under
   "Surface-based gold". Deferred again by the owner on Nov 29, 2026. For example, the light
   gold word in the Portfolio and Social Media headings measures about 1.7:1.
9. **Production ships React's development build** (`NODE_ENV=development` in the Netlify
   environment).
10. **Image weight.** `public/images` is about 116 MB, mostly unreferenced, and `/case-study`
    ships 10.6 MB.
11. **Theme pinning.** The first visit stores the theme in `localStorage` permanently.
12. **`SocialMediaCard.tsx`** still passes camelCase `fetchPriority`, which logs a React warning
    on the portfolio and social pages.
13. **Pre-existing lint**: `get-case-studies.ts` (unused `_context`) and `GuidingLight.tsx`
    (hook dependency). `npm run lint` also scans generated `.netlify/` and `dist/` files.
14. **Outdated résumé PDF.** `RESUME_URL` stays `null` until a new React/TypeScript résumé
    exists.

Environment:

15. **iCloud cleanup.** Remove the conflict copies (`.git/index 2`,
    `public/videos/video-1 2.mp4`, `… 2` / `… 3` folders in `dist/` and `.netlify/`), with
    approval.
16. **Move the repo out of iCloud.**

Future enhancement:

17. **Newsletter archive** on the website, for past editions of The BrightPath Update.

Case study views (deferred by the owner, Nov 29, 2026, when `/social-media` got the Portfolio
artwork). They still use the older backgrounds: plain grounds, alternating `bg-muted/30` or
grey `#273442` bands. There's no approved case-study background to reuse, so each needs its
own design and visual approval. Keep the dark overlays on the client hero photos: they protect
the white hero text and don't hide BrightPath artwork.

18. **Dale Tiffany social media case study** (`SocialMediaCaseStudyPage.tsx`). It opens
    from a `/social-media` card and also has its own prerendered URL,
    `/portfolio/dale-tiffany-social-media`, via `CaseStudyPage.tsx`.
19. **Living Better Life social media case study**: the same component, also at
    `/portfolio/living-better-life-social-media`.
20. **Web project case study views** (`WebProjectCaseStudyPage.tsx`, `DaleTiffanyCaseStudy.tsx`,
    opened from `/portfolio`).
21. **Light-mode subtitle contrast on the Portfolio artwork: resolved on PR #31** (Nov 29,
    2026, owner-approved). The `/portfolio` and `/social-media` subtitles take the approved
    Services hero lede colour in light mode only (`text-[rgba(26,34,56,0.82)]`, the value of
    `html.light .services-hero__lede`; the class itself isn't used because it also sets
    `max-width`). Measured on rendered pixels at 390/768/1440px: 8.10–8.32:1 typical, lowest
    single pixel 4.81:1. It was 4.29–4.40:1 with `text-muted-foreground`; `.services-body`
    (0.74) still dipped to about 4.1:1 on linework pixels at 390px. Dark mode is unchanged.
22. **Light-mode gold word in the `/portfolio` and `/social-media` headings: resolved on PR
    #31** (Nov 29, 2026, owner-approved). "Portfolio" and "Content" use the deep gradient
    `#846300 → #604400` in light mode only, through a new optional `emphasis` prop on
    `components/portfolio/BrightPathGradientTitle.tsx` (`'gradient'` default, so every other
    call site is unchanged, or `'deep-gradient'` → `.text-gold-deep-gradient`). It now
    measures 4.74–5.04:1 (5th percentile), and passes the 3:1 large-text bar on the
    backdrop; it was about 1.7:1. Dark mode is pixel-identical. This is **not** the full
    reconciliation of the two title components (item 8).
23. **CLOSED (Nov 29, 2026). Light-mode card text on the `/portfolio` and `/social-media`
    artwork: every finding resolved and verified on PR #31** (owner-approved). In light mode the cards have **no surface of their own**, so their text sits
    directly on the artwork. The fix is CSS only, in `globals.css` ("Listing-page cards,
    light mode"). It's scoped to `html.light :is(.portfolio-page-bg, .social-media-page-bg)
    .group`, and the card components appear on no other page. Dark mode is pixel-identical,
    and card sizes are unchanged. Final measurements: 246 light-mode text elements across
    both pages at 390/768/1440px, **none below its threshold at any measured pixel.**
    - **Grey text** (descriptions, industry labels, metrics, tags) uses the Services hero
      lede light colour `rgba(26,34,56,0.82)`, the same as the subtitles. It was 4.05–4.37:1
      and is now 7.86:1 or more (5th percentile), lowest pixel 4.63:1. `.services-body`
      (0.74) was tried first and dipped to 3.95:1 on linework at 390px.
    - **Gradient card titles and small labels** use the deep gold gradient (an added selector
      on `.text-gold-deep-gradient`). They were 1.6–1.8:1 and are now 4.97:1 or more, lowest
      pixel 4.67:1. "Bamvsthewrld" at 390px reads 4.69:1 when each pixel is compared with
      the gradient colour actually at its position. The 4.31:1 reported earlier compared
      pixels at the dark `#604400` end with the lighter `#846300` stop, so no colour change
      was needed.
    - **"View Project" / "View Case Study"** use the approved light primary CTA: solid
      `#846300`, cream label, 5.18:1 at rest, 4.77:1 on hover (`brightness(0.88)`, no opacity
      drop).
    - **"Also see my Social Media & Content Strategy work →"** (below the Portfolio grid)
      takes the lede colour in light mode: 7.57:1 or more, was 3.98–4.34:1. In light mode
      it hovers to the approved deep gold `#604400` (`hover:text-[#604400]`, scoped to this
      link only): 7.16:1 or more at every pixel, at 390/768/1440px. The theme-gold hover
      dipped to 4.42:1. Dark mode keeps white at rest and theme gold on hover.
    - **Measuring note:** use position-aware gradient sampling (`POSITIONAL=1` in the
      session's `textcontrast.cjs`). "Every pixel against the lightest stop" understates
      gradients.
24. **Cloudinary background URLs are unversioned** (found Nov 29, 2026). Cloudinary sends
    `max-age=2592000` (30 days), so after an asset is replaced under the same public ID, a
    browser that already has the old file can keep showing it for up to 30 days. The
    Cloudinary CDN itself served the replacement immediately. A fix is to add the asset's
    version segment (`/v<timestamp>/`) to the URL whenever an image is replaced. That's a
    code change, so it needs approval.
    - **Cloudinary ignores the version value** when choosing the asset (a stale or made-up
      `v…` still serves the current file). It only changes the cache key. So the Contact
      page's pinned `v1779684787…` URLs pick up re-exports too, and a bumped version is a
      safe cache-buster.
    - **Applied to the newsletter image on PR #31** (owner-approved Nov 29, 2026; the only
      code reference is `src/styles/globals.css:187`, `--newsletter-art-light`). Bump the
      version on the next re-export:
      `…/f_auto/q_auto:good/w_1920/c_limit/dpr_auto/v1795965334/brightpath/background-images/Optimized_Golden_Lighthouse_on_Topographic_Coast_imar8l`
      (version = the upload time, Nov 29, 2026 15:15:34 UTC; verified 200, 1920×1080).
    - **Better workflow for future re-exports:** upload them under a **new public ID** and
      switch the URL in a PR. Replacing in place publishes to production immediately, with no
      preview, and can't be rolled back by a deploy.
25. **Light background grounds are cooler or greyer than the cream page** (measured Nov 29,
    2026, from the image files). The paper colour of the brightest 60% of each image,
    against cream `#FAF6EF` (R−B 11):
    - homepage Services art `…h0pgqv`: `#F0ECE9` (R−B 7);
    - Portfolio/compass art `…qhyuw3`: `#F6F5F4` (R−B 2, almost neutral);
    - its mobile `…nonghd`: `#F5F3F1`;
    - Services mobile `…x49gkb`: `#F6F4F0`;
    - About timeline `…rydpdh`: `#F5EFE6` (R−B 15).

    The homepage also applies the approved grade `brightness(0.955) saturate(1.18)` to that
    art, which darkens an already darker-than-cream ground, and its cream veils fade the
    section edges into `#FAF6EF`, so the grey reads by comparison. The owner's re-edited
    newsletter image (Nov 29) measures `#FFF6E7` (R−B 24), a true champagne. Any change to
    the grade or veils is a design decision.
26. **Cloudinary `c_limit` doesn't apply: images are upscaled** (found Nov 29, 2026).
    `buildCloudinaryUrl` (`src/utils/cloudinary.ts`) and the CSS variables join
    transformations with `/`, which Cloudinary treats as chained steps. `w_1200` therefore
    resizes on its own, and the following `c_limit` has no dimensions and does nothing.
    - Measured: the 941×1672 portrait backgrounds are served at 1200×2132 (1.28× upscaled).
      The 1374×1145 About timeline art is requested at `w_1920` (1.4×).
    - The comma form `w_1200,c_limit` serves 941×1672 untouched.
    - Fixing it changes the delivered size of every image built this way, so it needs its
      own approval and visual check. Exporting the light art at or above the requested width
      avoids the upscale either way.
27. **Light-mode desktop artwork refresh: in progress on PR #31** (Nov 29, 2026; the new
    artwork awaits owner approval). The owner recoloured the two primary light **desktop**
    images in Photoshop to the champagne-cream of the newsletter art, and uploaded them under
    **new** public IDs in `brightpath/background-images/`:

    | Replaces | New public ID | Size | Paper colour |
    |---|---|---|---|
    | `773F3E3F-…_qhyuw3` (compass) | `brightpath-compass-light-desktop-warm_rhzuza` (v1795973643) | 2880×1200, WebP 43 KB | `#FFF6E4`, was `#F6F5F4` |
    | `09733844-…_h0pgqv` (lighthouse) | `Lighthouse_recolred_resized_kqoevq` (v1795973043) | 2880×1200, WebP 84 KB | `#FFF6E6`, was `#F0ECE9` |

    - Both keep the old 2.40:1 ratio, so every crop and position carries over.
    - All six references were swapped:
      - `pageBackgrounds.ts` (Portfolio and Social Media);
      - `cloudinaryAssets.ts` (homepage "How I Help" and Reviews);
      - `globals.css` `--home-art-services-light` (Services Build, Included and Tech Stack,
        plus the newsletter band emblem **below 1440px at every width, phones included**);
      - `globals.css` `--home-art-compass-light` (Services Process and closing CTA);
      - `ContactPage.tsx`. Contact keeps its versioned form, minus the old `.png`
        extension, which would transcode the WebP into a multi-MB PNG.
    - **Unchanged:** the mobile images (`x49gkb`, `nonghd`), the newsletter's ≥1440px art,
      the About timeline art (`rydpdh`, still the greyer `#F5EFE6`), all dark art and all CSS
      treatments.
    - **Measured:**
      - dark mode pixel-identical (23 section screenshots);
      - 372 light text elements across the affected sections: no new failures, median
        change +0.06;
      - pre-existing failures that remain: Services "Ongoing maintenance" (`#846300` on art,
        4.09 → 4.44:1) and the homepage "Failed to load reviews." error text (about 3.0:1,
        only seen when the API fails);
      - one new single-pixel dip: a Services lede at 768px, lowest pixel 3.42:1, typical
        6.04:1.
    - **Treatments that now work against the warm art (reported; not changed):**
      - The light grade `brightness(0.955) saturate(1.18)` (homepage, Services, band) turns
        the champagne into a darker tan: rendered `#F4E5D0` against `#FFF9E9` ungraded on
        Portfolio. It was introduced to lift grey art off the cream.
      - The cream veils `#FAF6EF` (R−B 11, cooler than the art's 22–33) wash the art toward
        a paler cream behind headings (`#F6F0E2`) and at section edges (`#F9F3EA`).
      - Any change to either is a design decision.

28. **Champagne light palette (`#FFF6E7`): audited Nov 29, 2026. Phase 1 implemented on PR #31
    (`ee8b0a6`, `211da4c`, `db9d685`). Desktop palette VISUALLY APPROVED by the owner on
    Nov 29, 2026:** the champagne palette, homepage hero V3, the Services hero and the
    illustrated desktop backgrounds. Preserve them. Phases 2–5 not started. Follow-ups are in
    item 29. The owner set `#FFF6E7` as the standard light background, aiming for a
    cohesive palette with seamless joins between illustrated and plain sections. Preserve card
    surfaces, navigation, typography, the accessible golds, the artwork, layouts and responsive
    behaviour. Dark mode stays untouched.
    - **Why:** the new desktop art is champagne (`#FFF6E4`/`#FFF6E6`), but every light background
      and fade is still cream `#FAF6EF` or cooler, so plain sections, the hero and the edge fades
      read grey or cool.
    - **Measured** (light, left-margin trace per page, PR #31 preview):
      - **1440px:**
        - Homepage and Services joins are seamless (ΔE ≤ 0.7) because every veil fades to
          cream. Plain-section middles are cooler: `home-work` `#F5EFE3`, `home-story`
          `#F6EEDE`.
        - **Portfolio/Contact → newsletter band: visible seam, ΔE 10.0 / 8.0.**
        - **Reviews:** white page (`--background` `#FFFFFF`), ΔE 5.3 into the band.
        - **About:** grey timeline art (`#F0ECE6`) plus `bg-gray-100` (`#F3F4F6`) sections; seams
          ΔE 5–7, and hard art edges (approved Oct 5). The white body shows during the
          `opacity: 0, y: 50` reveals.
      - **390px:** the mobile art (`x49gkb`, `nonghd`) is still the old grey (homepage
        `#E8E6E2`).
    - **Contrast on champagne vs cream:** champagne is fractionally lighter, so text gets slightly
      better:

      | Text | On cream | On champagne |
      |---|---|---|
      | Navy | 14.66 | 14.73 |
      | `#846300` | 5.18 | 5.20 |
      | `#604400` | 8.39 | 8.43 |
      | 0.74 grey | 6.48 | 6.50 |
      | 0.82 lede | 8.44 | 8.48 |
    - **Do not find-and-replace `#FAF6EF`.** It has two roles:
      - **Background colour, change:** `html.light .studio-hero` plus the critical CSS at
        `index.html:45`; `.home-work`; `.home-story`; `.site-footer`; `.services-page`;
        `.services-section--tonal` / `--warm`; `.services-atmos--warm::after`; `LegalPage.tsx`.
      - **Fades, veils and scrims, same alphas, recolour:** `.studio-hero__scrim` (desktop and
        stacked); `.home-services__veil`; `.home-reviews__veil`; `.newsletter-band__veil`;
        `.services-hero__scrim`; the `.services-atmos` scrim and feather variables (plus
        Process); `.services-cta__scrim`.
      - **Label text on gold, KEEP:** `--primary-foreground`; `html.light .studio-cta--primary`;
        `.nav-cta`; `html.light button.bg-primary` / `a.bg-primary`; the listing-card buttons;
        `FlipCard.css:71`. Cream on `#846300` is 5.18:1.
      - **Also keep:**
        - the dark-mode creams `#f5f0e8` / `rgba(245,240,232)`;
        - the gold glow pools;
        - the Contact cards, Services cards and white header.

        `--card` is undefined, so `bg-card` is transparent.
    - **Proposed tokens** (light `:root`; only `html.light` rules use them):
      ```css
      /* RGB triplets so fades can reuse them with alpha: rgb(var(--ground-champagne) / 0.74) */
      --ground-champagne:      255 246 231; /* #FFF6E7 section grounds, fades, veils */
      --ground-champagne-lift: 251 240 221; /* #FBF0DD plain-section lift (was #F5EFE3/#F6F0E5/#F7F1E6) */
      --ground-champagne-deep: 248 236 213; /* #F8ECD5 footer close, bottom settles (was #F3ECDD, 243/236/221, 241/233/218) */
      ```
      - A Tailwind `champagne` colour for TSX: `LegalPage`, the About light sections.
      - Keep a literal `#FFF6E7` in `index.html:45`.
      - Add `html.light body { background-color: rgb(var(--ground-champagne)); }` instead of
        changing `--background`, which also drives `bg-background/80` chips and the deferred
        case-study pages.
    - **Hero recommendation (V3), light only; composition, type and layout unchanged:**
      1. hero background → champagne;
      2. recolour the scrim stops, with the bottom settle `241,233,218` → `246,233,210`;
      3. **remove the whole-photo cream veil** (desktop 0.10 → 0.06; stacked 0.14 → 0.10);
      4. **drop `brightness(1.06)`**, keep `saturate(1.03)`;
      5. change the "How I Help" veil's top feather to champagne.

      Measured by injecting CSS in a test browser:
      - photo shadows L* 13.4 → 5.5 (1440) and 31.0 → 20.4 (390); detail sd 28.2 → 29.6;
      - seam ΔE stays ≤ 1.4, except 4.7 at 390px until the mobile art is re-exported;
      - hero text contrast unchanged (+0.02).

      Without step 5 the seam is ΔE 8.6–10.5.

      Optional, each to be measured: the desktop mask reaching full opacity earlier; more photo
      on phones; a warmer Photoshop re-grade of `brightpath-hero-image.webp` (no CSS filter).
    - **Phased plan** (each phase: page trace, contrast scans, dark mode pixel-identical):
      1. tokens plus every background and fade in **one** change, including hero V3 and the
         champagne band and footer. Changing backgrounds without fades creates seams.
      2. `html.light body` champagne: Reviews, and the About reveal flashes.
      3. About gray-100 → `champagne-lift`. This changes an approved treatment, so it needs
         approval.
      4. Owner re-exports under new public IDs: the mobile `x49gkb` / `nonghd` and the About
         `rydpdh`.
      5. Then measure whether the 0.72–0.74 heading pools can be lighter.
    - **Pending owner decisions:**
      1. token names and values;
      2. hero V3;
      3. About gray-100 → champagne;
      4. a champagne body (Reviews);
      5. ship desktop first, or wait for the mobile/About art;
      6. merge PR #31 before or after this work.
    - **Phase 1, as built** (owner-approved direction; commit `ee8b0a6`):
      - **Tokens** in the light `:root`: `--ground-champagne` 255 246 231,
        `--ground-champagne-lift` 251 240 221, `--ground-champagne-deep` 248 236 213. Plus a
        Tailwind `champagne` / `champagne-lift` / `champagne-deep` colour
        (`rgb(var(--…) / <alpha-value>)`).
      - **85 lines in `globals.css` recoloured, same alphas:**
        - `#FAF6EF` / `rgba(250,246,239,a)` → `--ground-champagne`;
        - `#f5efe3`, `#f6f0e5`, `#f7f1e6` → `-lift`;
        - `#f3ecdd`, `rgba(243,236,221)`, `rgba(241,233,218)` → `-deep`.

        That covers the hero, My Work, Beacon, the footer, the newsletter band, the Services page
        ground, the tonal, warm, atmosphere, hero and closing-CTA scrims, and the
        `.home-services` / `.home-reviews` veils.
      - **Also changed:** `index.html:45` → literal `#fff6e7`; `LegalPage.tsx` → `bg-champagne`.
      - **Kept:** the 9 gold-label `#FAF6EF` uses (`--primary-foreground`, studio-cta,
        nav-cta, `button`/`a.bg-primary`, listing-card buttons); `FlipCard.css`; every dark rule.
      - **Hero V3:**
        - the whole-photo veil is removed (desktop and stacked);
        - `filter` → `saturate(1.03)`;
        - the bottom settle uses `-deep` / 0.55. This replaces the `246,233,210` proposed in V3,
          and the measured result matches.
      - **Measured** (local, `VITE_NEWSLETTER_ENABLED=true`):
        - **Hero:** ground `#FFF6E7`; photo shadows L* p5 13.4 → 5.5 (1440), 11.7 → 4.1
          (1024), 31.7 → 21.0 (768), 31.0 → 20.4 (390); detail sd up at every width.
        - **Joins:** homepage, Services and legal pages all ≤ 1.0.
        - **Band → footer at 1440+:** 0.0–0.3 (was 2.4–2.8). The band's bottom feather now ends
          on `-lift`, the footer gradient's colour at that boundary, as dark mode ends on
          `#0b1220`.
        - **Services closing CTA → band:** 0.4–0.9 at all widths (was 2.2–2.8). Its bottom fade
          ends on champagne, the footer and band's opening colour.
        - **Contact → band:** 8.0 → 3.6 (1440) and 5.3 → 1.1 (768).
        - **Social → band:** 3.8 → 1.5 (768).
        - **Portfolio → band:** 10 → 5.5 at 1440px. The remaining step is the compass art's own
          lower edge (`#FFF2DB`) against `#FFF6E7`: equal lightness, a slight warmth
          difference, measured row by row. It can't be fixed with an overlay on that art.
          Options: accept it, or a Photoshop re-export whose lower edge settles to `#FFF6E7`.
        - **390px got worse, as predicted:** Portfolio/Social/Contact → band went 3–4 → 7–8.
          The mobile art (`x49gkb`, `nonghd`) is still the old grey; this resolves with the
          phase 4 re-export.
        - **Contrast:** 1,037 light text elements matched before/after. Median Δ +0.00, no
          element worse than −0.03, **no new failures**.
        - **Pre-existing failures, unchanged:**
          - footer "Inspired by" and "|" separators (4.1–4.2);
          - homepage Beacon paragraph (4.14);
          - "Hover over the cards…" (4.29);
          - "Failed to load reviews." (local-only API error state).
        - **Dark mode:** 146 shots across 9 routes × 3 widths. Captured in the same session,
          old vs new differ by ≤ 2 px at Δ9 (noise). Image decoding varies slightly between
          sessions.
        - **Page heights:** unchanged.
      - **Global side effect (expected):** the footer and newsletter band are champagne on
        **every** page, including About and Reviews, whose own grounds are phase 2/3.
    - **Phases 2–4, as built (Nov 30, 2026; awaiting the owner's final visual approval).** The
      owner re-exported the remaining light art; all three assets are in
      `brightpath/background-images/` (capitalisation exact):

      | Asset | Public ID | Version | Size | Paper colour |
      |---|---|---|---|---|
      | Mobile lighthouse (replaces `x49gkb`) | `brightpath-lighthouse-light-mobile-warm_ipomvx` | `v1796011657` | 1200×2132 WebP 50 KB | `#FEF8EA` |
      | Mobile compass (replaces `nonghd`) | `BrightPath-Compass-Light-Mobile_rf6uvt` | `v1796012082` | 1200×2132 WebP 32 KB | `#FFF8EA` |
      | About art (replaces `rydpdh` **on About only**) | `brightpath-about-light-warm_pqctvi` | `v1796012653` | 1920×1600 WebP 89 KB | `#FDF4E0` |

      - **Delivery** (the site's `f_auto/q_auto:good/w_N/c_limit/dpr_auto`): WebP 57 / 35 / 102
        KB at native size. Since the sources now match the requested widths, the item 26
        upscale no longer applies to these three.
      - **Mobile art:** all six references were swapped, with versioned URLs:
        - `--home-art-services-light-mobile` (Services Build and Included);
        - `--home-art-compass-light-mobile` (Services Process and CTA);
        - `cloudinaryAssets.ts` (homepage "How I Help" and Reviews, below md);
        - `pageBackgrounds.ts`: `PORTFOLIO_BACKGROUNDS.light.mobile` and
          `CONTACT_BACKGROUNDS.light.mobile`.

        Breakpoints, sizing and cropping are unchanged; the Contact touch fallback (plain
        champagne band) is unchanged.
      - **About:**
        - A new `--about-bg-light` variable is used by AboutPage's three artwork sections.
          `--timeline-bg-light` keeps the old `rydpdh` for `MultiPageFlowSection` on the deferred
          `/case-study`.
        - Selected Work and Skills: `bg-gray-100` → `bg-champagne-lift`.
        - The About root wrapper is `bg-champagne` in light mode, so sections fading in show
          champagne, not white.
        - Layout, `md:bg-fixed` parallax (fixed ≥768, scroll on phones), the reveal animations
          and the hard section edges are preserved.
      - **Reviews:** a full-width light wrapper `bg-champagne`. Its grey copy (subtitle,
        loading and empty states) takes the approved lede colour `rgba(26,34,56,0.82)`, because
        `text-muted-foreground` fell to 4.44:1 on champagne.
      - **Not a global `body` change:** a light `html.light body` champagne rule was tried
        first and **reverted**. It changed the deferred `/case-study` page, which shows the body
        ground (max Δ24). The case-study pages are verified unchanged (5 routes at 390/1440);
        the only differences are video-poster and carousel timing.
      - **Measured:**
        - **Joins** (21 page/width combinations): visible joins 8 → 2.
          - Phones: Portfolio → band 7.6 → 1.7, Social 7.0 → 0.3, Contact 8.2 → 2.6.
          - Reviews → band 8.8–9.1 → 0.0–0.6.
          - About at 1440: My Journey → Selected Work 4.2 → 1.3, Selected Work → Why 6.9 →
            1.0, CTA → band 6.1 → 5.1.
          - The remaining visible joins are Portfolio → band at 1440/768 (5.5–5.7, the
            compass desktop art's lower edge) and About's approved hard art edges, where the
            sample lands on drawn artwork.
        - **About fade-ins:** with sections held at opacity 0, the backdrop is `#FFF6E7` at
          390/768/1440 (it was white); every reveal completes.
        - **Contrast:**
          - phones, 154 elements before/after: Δ median 0.00, no new failures;
          - About, 297 elements: no new failures; the largest drop is navy 14.60 → 14.24;
          - Reviews, back to its pre-change 15 failures after the lede-colour fix. The
            remaining failures were already there: the gradient word "Clients" 1.79 (item 8);
            footer greys 4.1–4.2; the local-only "Failed to load reviews." red, 3.76 → 3.51,
            an error state (**fixed in light mode, see below**).
        - **Reviews error message, light mode (owner-approved Nov 30, 2026):** "Failed to
          load reviews." uses red-700 `#B91C1C` in light mode only (`ReviewsPage.tsx`,
          `theme === 'light' ? 'text-[#b91c1c]' : 'text-destructive'`). Measured on the
          rendered champagne ground at 390/768/1440: **6.04:1** (was 3.51:1). The shared
          `--destructive` token, dark mode and the error handling are unchanged. Reviews light
          failures 15 → 12 (the remaining ones are pre-existing: "Clients", footer greys).
        - **Reviews error message, dark mode (owner-approved Nov 30, 2026):** it was
          `text-destructive` `#7F1D1D` at **1.60:1**, and now uses red-400 `#F87171` in dark
          mode only (`theme === 'light' ? 'text-[#b91c1c]' : 'text-[#f87171]'`). Measured on
          the rendered ground `#18203A` at 390/768/1440: **5.81:1**. The light red-700, the
          shared `--destructive` token and the error handling are unchanged. Reviews dark
          failures 9 → 6 (the footer separators, below).
        - **Remaining Reviews contrast failures: inventoried Nov 30, 2026; all four RESOLVED the
          same day (owner-approved, PR #31).** As built:
          - "Clients": `emphasis={theme === 'light' ? 'deep-gradient' : 'gradient'}` in
            `ReviewsPage.tsx`, light **5.32:1** (p5, lowest 5.20); dark keeps the bright gradient
            (5.52–5.86, unchanged). No other heading changed (item 8 stays deferred).
          - Footer "Inspired by": `text-[rgba(26,34,56,0.82)] dark:text-gray-200`, light
            **8.14:1**; dark unchanged (15.1:1); "Edward Almeida" keeps its solid gold
            (4.90 light, 11.8 dark).
          - Footer "|" ×2: `aria-hidden="true"`, `text-gray-600 dark:text-gray-400`: light
            **6.57–6.59:1**, dark **7.43–7.50:1**. Links, spacing and layout unchanged.
          - **Measured:** Reviews 0 failures in both themes at 390/768/1440 (was 12 light, 6
            dark). Footer on 11 routes × 2 themes × 3 widths: computed colours correct
            everywhere; pixel diffs only in the footer text rows (≈300–500 px light, 60 px
            dark, max Δ49–51). The band → footer transitions are untouched. The large diffs on
            `/case-study`, `/about` at 768 and the Dale Tiffany case study reproduce in a
            same-code control (video posters, carousel, fixed backgrounds).

          The original inventory (12 light failures, 4 elements × 3 widths; three in the global
          footer, so they failed on every page):

          | Element | Where | Fg → bg (rendered) | Ratio | Shared? | Recommendation | Scope / risk |
          |---|---|---|---|---|---|---|
          | "Clients" (h1 gradient word) | `ReviewsPage.tsx` → `components/BrightPathGradientTitle` | yellow-500 → yellow-600 on `#FFF6E7` | 1.79 (needs 3) | Reviews only | Light only: `emphasis="deep-gradient"` (≥ 5.20:1); dark keeps the bright gradient | One call site, light only; it's the first instance of item 8 outside Contact and the listing pages |
          | "Inspired by" | `Footer.tsx` (`text-neutral-500` `#737373`) | on `#FBF0DC` | 4.16 | Every page | Light only: lede `rgba(26,34,56,0.82)` (8.10) or `.services-body` 0.74 (6.27). "Edward Almeida" (solid gold) already passes | Global footer; re-measure the band → footer area on all pages |
          | "\|" separators ×2 | `Footer.tsx` (`text-gray-500` `#6B7280`) | on `#FAEEDA` | 4.21 (light), 3.90–3.93 (dark, on `#0A101D`) | Every page | Decorative: add `aria-hidden="true"`. For legibility too: gray-600 `#4B5563` (6.59) light and gray-400 `#9CA3AF` (7.49) dark | Global footer, **both themes** (the dark change needs approval) |

          The 7 single-pixel dips ("Start Your Project", "Contact Us", the active "Reviews" nav
          label) are antialiased button and nav corners; their 5th percentiles are 5.18–5.58.
        - **Dark mode:** 145/146 shots identical (homepage decode noise); About dark identical;
          one Reviews dark shot differs only in the band emblem's decode noise.
        - **Page heights:** all 27 light/dark page heights identical.
        - **Lint / types / tests / build:** lint 0 errors; tsc 0; 121/121; build plus prerender
          verification passes (the About snapshot is dark, so it correctly references the dark
          variable).
    - **Also open from PR #31:**
      - newsletter button corner radius (2px `.studio-cta`) vs the Portfolio card buttons (6px
        `rounded-md`), owner to choose;
      - Services lede single-pixel dips (lowest 3.52:1, typical 6.3:1);
      - the homepage reviewer names in the legacy gradient (1.84:1), part of item 8.

29. **Owner review of Phase 1: three refinements. All three APPROVED (contact: Option B) and
    IMPLEMENTED on PR #31, Nov 29, 2026; awaiting the owner's visual approval.** Results are under
    "As built" at the end of this item. Preserve the approved tokens and hero. Don't touch
    Cloudinary art or the About/Reviews backgrounds. Keep dark mode, except for the shared
    button radius if it's approved.
    1. **Listing-card surfaces.** The `/portfolio` and `/social-media` cards look champagne and
       translucent, while the homepage and Contact cards are solid off-white. **This is not
       intentional:** the cards use `bg-card`, and `--card` is never defined, so they render
       transparent and the page artwork shows through. Light-mode card surfaces today:

       | Cards | Surface |
       |---|---|
       | Homepage "How I Help" (`HomePage.tsx:85`) | `bg-gray-50` `#F9FAFB` |
       | Contact (approved Nov 25) | `bg-gray-50` |
       | Homepage My Work | `bg-white` |
       | Services | white at 0.72 |
       | Listing cards | **transparent** |

       `bg-card` is also used by the deferred case-study pages, so **don't define `--card`
       globally** (it would change them, in both themes).
       - **Recommended:** a scoped light rule beside the existing listing-card rules,
         `html.light :is(.portfolio-page-bg, .social-media-page-bg) .group { background-color: #f9fafb; }`.
         That's the approved homepage/Contact off-white; borders, images, spacing and hover are
         unchanged. Mock-up reviewed in the browser only.
       - **Text on `#F9FAFB`:** `#846300` 5.34:1; the deep gradient ≥ 5.34:1; the 0.82 grey and
         navy pass comfortably; the button labels are unchanged at 5.18:1.
       - **Dark mode not changed.** The dark listing cards are also transparent, against
         `#1A2238` on the homepage; that's a separate decision.
    2. **Contact page → newsletter band repeats the lighthouse.** The Contact page shows the
       lighthouse art (`kqoevq`, fixed from md). The band then restarts with the lighthouse
       emblem below 1440px, or the newsletter's own lighthouse art at 1440+. Both options were
       mocked in the browser at 1440/768/390.
       - **Recommended (B), continuous canvas:** a route modifier `newsletter-band--contact`
         added in `Footer.tsx` via `useLocation`. Its art layer shows the **Contact page's own
         background**, using the same image, `cover`, centre and `background-attachment: fixed`.
         Because both layers are pinned to the viewport, page and band read as **one image**
         with no second lighthouse. The band veil keeps only its heading pool (no edge
         feathers).
         - Only on `(min-width: 768px) and (hover: hover) and (pointer: fine)`. Touch devices
           (iOS ignores fixed attachment) and phones get a **plain champagne band**.
         - Move the Contact image URLs into `src/config/pageBackgrounds.ts` and pass the band
           its image through a CSS custom property, so there's one source.
         - `NewsletterSignup` (the semantic section, form and accessibility) is untouched; the
           art and veil stay `aria-hidden`; other routes are unchanged; light mode only.
       - **Fallback (A):** a plain champagne band on `/contact` at all widths. Hide the art
         layer, and below 1440 drop the emblem's reserved `padding-top: 13.5rem` to `3rem`.
         Simplest and lowest-risk.
       - **Dark mode** has the same repetition (the dark lighthouse page plus the dark emblem).
         Not changed; a separate decision.
    3. **Button radius.** Three radii are in use today:

       | Radius | Used by |
       |---|---|
       | **2px** | `.studio-cta--primary` (homepage, Services and About hero CTAs, newsletter "Keep Me Updated"); `.nav-cta` "Contact Us"; the About hero bordered secondary; the newsletter inputs |
       | **6px** (`rounded-md`) | Portfolio/Social card CTAs; homepage "Tell Me About Your Business"; About "Let's Talk" and "Explore My Portfolio"; Reviews "Start Your Project" |
       | **8px** (`rounded-lg`) | Contact "Send Message" and the Contact inputs and textarea |

       - **Recommended:** 6px everywhere via `calc(var(--radius) - 2px)`, so it tracks
         Tailwind's `rounded-md`. Apply it to:
         - `.studio-cta--primary`, `.nav-cta` and `.about-hero__cta .studio-cta--ghost`;
         - `.newsletter__input` (to match its 6px button);
         - Contact's `rounded-lg` button, inputs and textarea → `rounded-md`.
       - **Unchanged:** colours, sizes and padding (the radius doesn't change the box), focus
         rings (outlines follow `border-radius` in current browsers) and functionality. It
         applies in both themes (owner-allowed).
       - **This supersedes the 2px "considered button" detail** of the approved Aug 2026
         homepage system and the `.nav-cta` comment. Text-link CTAs (the hero "View Our Work"),
         `.services-pill` (2px) and `.services-card` (3px) aren't buttons and stay as they are
         unless the owner says otherwise.
    - **As built (Nov 29, 2026):**
      1. **Cards.** `html.light :is(.portfolio-page-bg, .social-media-page-bg) .group
         { background-color: #f9fafb; }` sits in the "Listing-page cards" block of
         `globals.css`. `--card` is still undefined, so the case studies are unaffected.
         - Hover is unchanged: the shadow and `translateY(-8px)`; buttons darken with
           `brightness(0.88)`.
         - Contrast: 177 Portfolio and 90 Social Media measurements at 390/768/1440, **0
           failures**. Only the image badges have single-pixel corner dips over photos, as
           before.
      2. **Contact continuity.**
         - `CONTACT_BACKGROUNDS` now lives in `src/config/pageBackgrounds.ts`;
           `ContactPage.tsx` imports it, and its local `BG_IMAGES` is gone.
         - `Footer.tsx` adds `.newsletter-band--contact` when
           `pathname.replace(/\/+$/, '') === '/contact'`, which handles Netlify's
           trailing-slash `/contact/`. It also passes `--newsletter-canvas:
           url(<CONTACT_BACKGROUNDS.light.desktop>)`.
         - CSS, light only:
           - **default:** the art is hidden, `padding-top: 3rem` (the emblem's reserved space
             is dropped, so Contact is 168px shorter at 390/768), heading-pool veil;
           - **`(min-width: 768px) and (hover: hover) and (pointer: fine)`:** the art shows
             `var(--newsletter-canvas)` with `cover`, centre and `background-attachment: fixed`,
             no mask. The veil is the heading pool plus the usual bottom feather to `-lift`;
             only the top feather is dropped.
         - `NewsletterSignup` and the other routes are untouched; their bands still show their
           artwork.
         - **Measured, light:**
           - fine pointer at 1440/1024/768: the band shows the same image (`…kqoevq`, fixed).
             Contact → band ΔE 0.0–0.6 (was 3.6 at 1440, plus a restarted lighthouse);
             band → footer 0.0–0.7;
           - the join across 3 scroll positions averages 0.3–2.4 (max 3.7 at 1440: artwork
             linework);
           - **touch tablet (820) and phone (390): plain champagne band** (art `display:none`).
             At 390 the join is ΔE 6.7 (was 8.2), still the old grey mobile Contact art
             (`x49gkb`); it resolves with the phase 4 re-export;
           - band text on the Contact canvas at 768/1024/1440/1920: 40 measurements, 0 failures.
         - **Dark-mode lighthouse duplication, NOT changed, for a separate future review:** the
           dark Contact page shows the dark lighthouse art (`vrt9t4`, fixed from md), and the
           dark band then repeats the lighthouse: the emblem below 1440px, the Services dark art
           from 1440px. The same Option B pattern would apply if approved.
      3. **6px radius**, `calc(var(--radius) - 2px)`, both themes:
         - `.studio-cta--primary`: homepage, Services and About hero CTAs, and the newsletter
           submit;
         - `.about-hero__cta .studio-cta--ghost` and `.nav-cta`;
         - `.newsletter__input`;
         - Contact's inputs, textarea and "Send Message": `rounded-lg` → `rounded-md`.

         The shared focus rule was split, so `.nav-link:focus-visible` keeps its 1px ring
         corners and `.nav-cta` keeps 6px when focused. Excluded: text links, pills, badges and
         cards; `.services-pill` stays at 2px.
      4. **Dark listing cards and bottom-aligned buttons** (follow-up, owner-approved Nov 29,
         2026). Before this, the dark Portfolio **and** Social Media cards were transparent
         (`bg-card` with `--card` undefined).
         - `html.dark :is(.portfolio-page-bg, .social-media-page-bg) .group
           { background-color: #1a2238; }`: midnight navy, the homepage "How I Help" dark card.
           Next to the `#f9fafb` light rule; `--card` still undefined; case studies untouched.
         - **Bottom-aligned CTAs, CSS only, both themes, same scope:** `.group` becomes a flex
           column; `.group > .p-5` gets `flex: 1 1 auto` and a flex column;
           `.group > .p-5 > :last-child` (the button in all five cards) gets `margin-top: auto`.
         - **Measured** at 1440/1024/768/390, both themes:
           - button-top spread per row 0px (was up to 42px on Portfolio, 10px on Social);
           - 21px under every button;
           - phones are single-column and unchanged.
         - **Regression:**
           - all 54 page heights identical;
           - Services, Contact, Privacy, Terms, About and Reviews pixel-identical in both themes;
           - the homepage differs only by its known 15 px image-decode noise;
           - light listing pages change only where cards share a row (390px identical).
         - **Contrast:** light 0 failures (267 measurements); dark 0 failures except the scanner's
           Dale Tiffany "AFTER" reading, a hover cross-fade artefact.
         - **That badge, measured in stable states:** pointer parked = "AFTER" 10.00:1 (dark),
           5.33:1 (light); pointer on the image = "BEFORE" 9.86:1 (dark).
         - **Light "BEFORE" badge: fixed (owner-approved, Nov 29, 2026).** It was 3.67:1
           (`#FAFAFA` on `bg-destructive` `#EF4444`, 12px, hover-only).
           - `html.light .portfolio-page-bg .group .bg-destructive { background-color: #dc2626; }`
             (Tailwind red-600). Scoped there, because the shared `--destructive` token also
             drives the button variants and the Dale Tiffany case-study page; those and dark
             mode (`#7F1D1D`) are unchanged.
           - **Stable hover state:** 4.66:1 rendered at 1440/768/390 (4.63:1 computed).
           - Badge 62.8×24px, 12px/500, white label, hover cross-fade unchanged.
           - "AFTER" 5.33 (light) / 10.00 (dark); dark "BEFORE" 9.86.
           - Resting Portfolio and Social pages identical in both themes (one 390px card-image
             diff reproduced by a same-code control).
         - **States:** gold border, dark glow and the hover lift (`translateY(-8px)`) preserved;
           buttons keep their theme fill and hover and the 6px radius; Tab reaches each card
           button with a visible focus ring.
      - **Verification:**
        - **Dark mode:** captured with the old radii re-injected in the test browser, **142/146
          dark shots are pixel-identical** to before. The 4 homepage shots differ by the same
          image-decode noise that a same-code control reproduces. As built, the dark changes
          sit only at button and input corners (for example 64 px at the nav CTA).
        - **Page heights:** unchanged except Contact light at 390/768 (−168px, intended).
        - **Forms, both themes, submitted empty:** the newsletter shows
          "Please enter your email address." (`aria-invalid`, focus moves to the field); the
          Contact form is blocked (3 invalid fields); **no request reached either API**
          (intercepted).
        - **Focus rings:** unchanged colours, following the 6px corners.
        - **Tests and build:** lint 0 errors (the 1 existing warning); tsc 0; 121/121 tests;
          build plus prerender verification passes.

30. **Case Study Visual Refresh (future enhancement; documented Nov 30, 2026, nothing
    approved or implemented).** Found during the owner's final visual review of PR #31: the
    individual social media case-study pages still use the previous background treatment.
    - **Goal:** extend the newly approved BrightPath system to **every** individual
      case-study page: the champagne palette and tokens (`--ground-champagne*`, Tailwind
      `champagne`), the approved illustrated artwork, the solid card surfaces (`#F9FAFB`
      light / `#1A2238` dark), the surface-based gold typography (deep gradient and solid
      `#846300` on light surfaces) and the 6px button radius.
    - **Scope:** supersedes the separate case-study items 18–20 (Dale Tiffany and Living
      Better Life social media case studies, the web project case study views) and covers
      `/case-study` (`MultiPageFlowSection`, still on `--timeline-bg-light` / `rydpdh`). It
      touches the case-study components' share of the gradient review (item 8) and the
      duplicate `portfolio/BrightPathGradientTitle.tsx`.
    - **Constraints already known:**
      - `bg-card` is used by these pages and `--card` is undefined; don't define it
        globally (it would also change both themes at once). Scope per page;
      - a global `html.light body` champagne rule changes `/case-study` (max Δ24), which is
        why Phases 2–4 used per-page wrappers;
      - keep the dark overlays on the client hero photos (they protect the white hero text);
      - measure every page in both themes at 390/768/1440 (position-aware gradients) and
        prove dark mode unchanged wherever it isn't meant to change.
    - **Process:** its own feature branch and PR, started only **after PR #31 is merged and
      production is verified**, and **after item 31** (the Dale Tiffany content refresh takes
      priority). Page-by-page design and visual approval; don't expand PR #31's scope.
    - **Case-study video player accessibility (pre-existing, measured Nov 30, 2026 on the
      Dale Tiffany page; not changed).** The lightbox in `SocialMediaCaseStudyPage.tsx` (also
      used for images):
      - no `role="dialog"` or `aria-modal`, and no accessible name for the player;
      - opening doesn't move focus into it: focus stays on the card behind the overlay, so Tab
        and screen readers can still move through the page underneath (no focus trap);
      - **Escape doesn't close it**;
      - closing drops focus to `body` instead of returning it to the card that opened it;
      - the close button reads "Close image preview" even for videos;
      - the video autoplays with sound (`autoPlay`, unmuted) and has no captions track;
      - the reel cards' 3:4 crop no longer matters for the Dale Tiffany reels (video stills,
        item 31), but other galleries still use image thumbnails.

      Fix as part of this refresh, or as its own small PR: dialog semantics, focus into the
      player and back to the card, Escape to close, a media-appropriate close label, and a
      decision on autoplay with sound. Verify keyboard and screen reader behaviour in both
      themes.

31. **Dale Tiffany social media content refresh. COMPLETE: released Nov 30, 2026 in PR #33
    (`3f97d81`, production deploy `6b0d32facb3023bdb956ab9c`), verified on production.**
    The owner moved it ahead of the testimonial PR (the overwritten thumbnails were already
    live and playing the wrong videos). As built:
    - `src/data/caseStudies/daleTiffanySocial.ts` only. Each entry was located by its
      **thumbnail public ID** and updated in place (gallery order unchanged); each keeps its
      platform badge.
    - **Thumbnails are video-generated stills (owner-approved Nov 30, 2026)**, replacing the
      overwritten image thumbnails, whose 9:16 artwork lost its top text in the 3:4 cards.
      - `buildCloudinaryVideoStillUrl(videoPublicId, { second, cropY })` in
        `src/utils/cloudinary.ts` (logic in `src/utils/cloudinaryVideoStill.ts`, free of
        `import.meta.env` so tests import it). Output: `so_<second>/c_crop,w_1080,h_1440,
        x_0,y_<cropY>/c_scale,w_600/f_auto/q_auto:good/<versioned video ID>.jpg`. That's a
        3:4, 600px still, derived and cached by Cloudinary on first request; nothing is uploaded.
      - Each entry passes **the same versioned public ID as its own video**, so a still can't
        come from another reel. `tests/cloudinary-video-still.test.js` guards the URL format,
        the validation and the data (ten entries, gallery order, same-video, approved
        second/crop, crop inside 1920px, alt text).
      - **Approved picks** (second / crop top): Christmas Mosaic 29/400, Cordelia 10/320,
        Peacock TG 25/320, Benezian Hummingbird 20/420, Briar Dragonfly 16.5/360, Fairy 27/420,
        Florieta 23/160, Saujon 17/240, Pondside Frog 18/480, Rose Bush 22/160. The Christmas
        Mosaic votive touching the left edge and the Briar Dragonfly "Dale Tiffany" signature
        are approved as shown.
      - Changing a still means choosing a new second/crop (preview it with the evidence
        scripts in `~/BrightPath-evidence/2026-11-30/item31-dale-tiffany-reels/proposed-stills/`);
        don't upload images.
      - The old thumbnail images (`yellow-sconce-thumbnail_gh4cej` … `enid-thumbnail_ucmxp7`)
        stay in Cloudinary, unreferenced, not deleted.
    - **Videos** are new uploads in `brightpath/portfolio/social-media/dale-tiffany/reels/`
      (`v1796015952`–`v1796017031`), all 1080×1920 H.264 with AAC audio, 23–37 s, 4.4–10.5 MB.
    - Owner decision: `enid-thumbnail_ucmxp7` (Pondside Frog) had **never** been referenced in
      the code. It replaces the local "Styling tips" slot (`reel-9.mp4` /
      `reel-9-thumb.avif`). Those two files stay in `public/`, unused, not deleted.
    - IDs are `dt-social-video-<product>`; alt text (the play button's accessible name) is
      "<Product> reel". No descriptions or claims were added.
    - **Verified (video stills):**
      - each delivered still (WebP, 32–77 KB) equals the same second/crop cut locally from its
        own reel (difference 1.0–3.2), vs 21.9 or more against any other reel;
      - in the browser, all 10 show their approved still (600×800), open with Enter and with a
        click, play the right versioned video with audio and native controls within about
        2.8 s, and close via X and the backdrop;
      - no console errors; 10/10 stills and no overflow at 390/768/1440 in both themes; card
        sizes, badges and alt text unchanged;
      - lint 0 errors, tsc 0, 127/127 tests, build plus prerender verification.
    - **Pre-existing, not changed:** the player's accessibility issues (now listed under item
      30) and the `/social-media` Dale Tiffany card's `fetchPriority` warning (item 12).

    Original plan below. The owner collected all 10 Cloudinary asset pairings before the work
    started.
    - **Where:** the Dale Tiffany social media case study (`SocialMediaCaseStudyPage.tsx`,
      opened from its `/social-media` card and prerendered at
      `/portfolio/dale-tiffany-social-media` via `CaseStudyPage.tsx`) and its
      `VideoCarousel.tsx`; check the `/social-media` card too.
    - **When:** its own feature branch and PR, after PR #31 is merged and production is
      verified and after the testimonial PR (item 33), and before the item 30 visual
      refresh. Content only; the case-study redesign
      stays item 30.
    - **Checks to plan:** each asset's delivery and dimensions; poster/thumbnail pairing per
      reel; versioned URLs (item 24); the snapshot timing of `VideoCarousel` mount
      animations (see Known issues); page weight; video carousel keyboard access.

32. **Reviews page featured-card surfaces. IMPLEMENTED on PR #37 (Nov 30, 2026), awaiting
    visual approval:** light `bg-gray-50` `#F9FAFB`; dark unchanged (`#111a31 → #1A2238`). The
    finding as documented: In light mode the
    featured testimonials on `/reviews` are light blue, not the approved off-white card
    surface. Cause: `FeaturedTestimonials.tsx` hard-codes
    `bg-gradient-to-br from-[#f8fbff] to-[#edf4ff]` (dark: `#111a31 → #1A2238`). The regular
    `ReviewCard` already uses the approved `bg-gray-50` (light) / `#1A2238` (dark), as do the
    homepage "How I Help" and the listing cards. Likely fix: `bg-gray-50` in light only, then
    re-measure contrast (label `text-primary`, body `text-gray-800`) and get visual approval.

33. **Testimonial improvements and Robin Walsh as the third client review. IMPLEMENTED on PR
    #37 (Nov 30, 2026), awaiting visual approval; WordPress not touched.**
    - **As built:**
      - **Data rules:** `src/services/reviewData.ts`, pure and unit-tested
        (`tests/review-data.test.js`, 18 tests, 145 in total):
        - every line break, `<br>` or `<p>` is a paragraph boundary; tags are removed and
          entities decoded once, after the tags;
        - each paragraph renders as React text (no `dangerouslySetInnerHTML`); whitespace within
          a paragraph collapses as before, so Marlene's text is unchanged.
      - **Ratings:** `rating` is `number | null`; an empty or 0 rating shows no stars.
      - **Optional ACF fields:** `review_heading` and `display_order`. Ordered reviews come first,
        lowest first; the rest follow in WordPress order (newest first).
      - **Featured:** the ACF flag decides, in display order. The old name list
        (`LEGACY_FEATURED_AUTHORS`) applies only when **no** review is flagged.
        `featuredTestimonials.utils.ts` was removed. Labels come from `project_context` or the
        company (the same text as today).
      - **Reviews page:** featured cards in two columns from 1024px; an odd final card spans both
        (`lg:col-span-2`), with its text held to `lg:max-w-[45rem]` (about 65–75 characters
        per line). The optional heading is an `h3` under a visually hidden
        `h2 "Featured reviews"`. Type classes sit on each `<p>`, because the site's mobile
        paragraph rule would otherwise make them 14px. Photo `alt=""` (the name is next to it).
        Quotes are typographic “ ” (they were " "); otherwise dark mode is unchanged. The
        featured body text is **upright, not italic** (owner, Nov 30, 2026), in both themes.
        The homepage excerpts stay italic.
      - **Homepage:** `selectHomepageReviews`, the first 3 in display order; equal-height cards.
        An unrated card keeps the star row's height from md up (an `aria-hidden` spacer), so the
        quotes line up. Reviewer names are `h3` (were `h4` under the section `h2`); light mode
        uses `deep-gradient` (the legacy gradient measured 1.84:1), dark keeps `gradient`.
        "Read more" carries `aria-label="Read more from <name>'s review"`.
      - **Preview fixture (REMOVED in PR #39, Dec 1, 2026):** `src/services/reviewPreviewFixture.ts`. It was active only off the
        production hosts, with `?reviews-preview=after` (kept for the tab; `=off` clears it). It
        applies the planned WordPress state in memory: Bridget 1, Marlene 2, both featured;
        Robin added as featured, rated 5 (confirmed by Robin, Nov 30, 2026), order 3, built from
        the case-study testimonial.
    - **Measured** (deploy preview with the fixture; 390/768/1024/1440, both themes):
      - Robin's rendered heading and 11 paragraphs are identical to the source at all 8;
      - homepage cards are equal height from 768px and the quotes aligned;
      - contrast: 0 failures (homepage section 42 measurements, Reviews 72). Production light
        has 6 failures, the reviewer names at 1.84:1;
      - no overflow and no console errors;
      - at 1024/1440, Bridget and Marlene's card sizes are identical to production.
    - **Code deployed before any WordPress change:** only Bridget is featured, and Marlene moves to
      the regular grid (still shown). That's why Marlene's flag is ticked first (sequence
      below).
    - **Which WordPress (investigated Nov 30, 2026, read-only):** production reads
      **`https://cms.brightpathwebstudio.org`**; make every change in
      `cms.brightpathwebstudio.org/wp-admin`. It's hosted in **mytCreative's GoHighLevel
      account** (owner, Nov 30, 2026), which matches the `leadconnector-antivirus-shield/v1`
      REST namespace.
      - **`darkslategray-leopard-413935.hostingersite.com` is a separate, older installation, not
        production.** Its REST site name is the temporary domain, and its review IDs differ
        (Bridget 58; Marlene **twice**, 53 and 52, against 139/122 on production). Its Marlene
        53 is `featured: true`, which is why its toggle shows Yes while production's 122 is
        `false`. Its phase cards are older content ("Launch & Deployment", "Contact Now"). It
        runs the repo plugins: our `brightpath/v1` case-studies route, and `acf` added by
        `register_rest_field`. Its field groups are registered in PHP (`acf_add_local_field_group`
        in `wordpress-plugin/brightpath-custom-content.php`), which is why ACF → Field Groups
        shows All (0) there. Don't edit it for production.
      - **Production's setup, from its public REST:**
        - the `cptui/v1` namespace (Custom Post Type UI);
        - `acf/v3` plus the schema text "Expose advanced custom fields." (the free "ACF to REST
          API" plugin);
        - date return format `d/m/Y`;
        - ten review fields. The repo plugin defines only five and returns `Y-m-d`, so
          production's groups are not this PHP; most likely field groups saved in the database.
          To confirm: ACF → Field Groups **on cms.**
      - **ACF Pro dependency:** production's Services phase cards use a **Repeater**
        (`back_card_bullet_points` → `{list_item_text}` rows), a Pro-only field type. **Keep ACF
        Pro installed and active.**
      - ACF's licence docs (2024): an **expired** licence keeps existing Pro fields and the front
        end working, still allows editing existing field definitions, and blocks only creating
        new Pro-type fields and updates.
      - `review_heading` (Text) and `display_order` (Number) are free field types, so adding them
        needs no renewal.
    - **WordPress configuration (owner, after approval):**
      1. In the "Review Details" field group, add `review_heading` (Text, optional, label
         "Testimonial heading") and `display_order` (Number, optional, min 1, step 1, label
         "Display order"). The group already shows in REST.
         - **If "Review Details" isn't listed under Field Groups on cms.** (code-registered), don't
           edit code on the server. Create a **new, separate** field group "Review Display" with
           just these two fields, location "Post Type is equal to reviews" and "Show in REST API"
           on. Existing field keys and data stay untouched, and ACF to REST API returns every
           field on the post, so the site reads them the same way.
      2. Check that `review_text` is a **Textarea** (any "New Lines" setting) or WYSIWYG, not a
         single-line Text field, which would drop Robin's paragraph breaks.
      3. `rating` **stays required** (no change): Robin's rating is 5, confirmed by Robin on Nov 30,
         2026, so making it optional is no longer needed. Unrated reviews are still supported in
         code for the future.
    - **Owner decisions (approved Nov 30, 2026):**
      - add both optional ACF fields;
      - Bridget `display_order` 1; Marlene `featured` ticked and `display_order` 2, **before
        merging**;
      - correct Bridget's duplicated attribution, which reads "Founder & CEO, Living Better Life
        • Living Better Life". Set `reviewer_role` to "Founder & CEO" and keep
        `reviewer_company` "Living Better Life", so it reads "Founder & CEO • Living Better
        Life", the same pattern as Marlene's "Owner • Angel City Massage". Her `review_text`,
        excerpt and `project_context` are unchanged;
      - Marlene's sign-off: put "With sincere thanks," and "Marlene Fenton" on their own lines in
        `review_text`, with no wording changed. The code now shows each line as its own
        paragraph;
      - Robin's `rating` **5** (Robin confirmed it, Nov 30, 2026; this replaces the earlier "empty"
        decision), `display_order` 3;
      - remove the preview fixture (`reviewPreviewFixture.ts` and its two lines in
        `reviews.service.ts`, plus the fixture test) in a **separate follow-up PR**, after
        Robin's published review is verified on production;
      - keyboard focus styling (the browser's default blue ring on the homepage "Read more"
        links and other content links and buttons) is deferred to a future accessibility
        review.
    - **Step 1 DONE by the owner (Nov 30, 2026) on cms.** with ACF Pro left installed and active:
      - added `review_heading` (Text) and `display_order` (Number);
      - Bridget: role "Founder & CEO", company "Living Better Life", order 1;
      - Marlene: `featured` on, order 2, sign-off on separate lines.
    - **Verified read-only, Nov 30, 2026**, on the cms. REST API and production `/api/reviews`
      (identical):
      - Bridget 139: `reviewer_role` "Founder & CEO", `reviewer_company` "Living Better Life",
        `featured` true, `display_order` "1";
      - Marlene 122: `featured` true, `display_order` "2", `review_text` ends `…web designer.
        \r\nWith sincere thanks, \r\nMarlene Fenton`. Her wording is identical to before,
        whitespace aside;
      - both expose `review_heading` (empty) and `display_order`. ACF returns the order as a
        string; `parseOrder` handles it;
      - on the PR #37 preview with real data (fixture off), 390/768/1024/1440 in both themes:
        both reviews featured in order; Bridget's byline is "Founder & CEO • Living Better
        Life"; Marlene has 3 paragraphs (the sign-off lines get normal paragraph spacing);
        homepage cards are equal height; contrast 0 failures (homepage 40 measurements,
        Reviews 44 per theme); no overflow and no console errors.
      - Production (old code) still shows both reviews correctly, with the new byline.
    - **Step 2 DONE:** PR #37 merged (`08730bc`), production deploy
      `6b0dc7348f93d598e14a0442`, verified Nov 30, 2026.
    - **Steps 3–5 DONE (Nov 30, 2026):** the owner published Robin's review (post 157, slug
      `robin-walsh-review`, published 19:44:02 UTC; rating 5, featured, order 3; `review_date`
      corrected to 18/05/2026). Verified read-only on production: all 11 paragraphs, the
      approved excerpt and heading, the headshot (pixel-identical to the reference), Bridget →
      Marlene → Robin. Robin's byline is "Founder • AweStruck Intelligence" (`reviewer_role`
      "Founder", `reviewer_company` "AweStruck Intelligence"), kept by the owner for consistency.
    - **Follow-up DONE: PR #39** (`c4f3b4a`, Dec 1, 2026): homepage row alignment and the fixture
      removal (see "Resume Here").
    - **Publishing sequence (each step with approval):**
      1. **Before merging** (no visible change: the live code ignores the order and flag
         fields): add the two fields; set Bridget's `display_order` to 1; tick Marlene's
         `featured` and set her `display_order` to 2. Check `/api/reviews` (read-only) shows
         both as `featured: true`.
         - The Bridget attribution and Marlene sign-off edits **are** visible on the live
           site at once: the byline, and Marlene's line breaks once the new code renders them.
           Today's code collapses the breaks into spaces, so her text looks the same until the
           merge.
      2. Merge PR #37 and verify production: 2 homepage cards and 2 featured reviews, as before,
         on the off-white surface.
      3. Upload `public/images/case-studies/awestruck/robin-profile.png` (400×400) to the
         WordPress Media Library, alt "Robin Walsh".
      4. Create Robin's review (title "Robin Walsh's Review") with these fields:
         - `reviewer_name` Robin Walsh; `reviewer_role` "Founder, AweStruck Intelligence";
           `reviewer_company` blank; `project_context` AweStruck Intelligence;
         - `review_heading` "Why Hire Tisha in the Age of DIY Website Builders and AI?";
         - `review_text` the 11 paragraphs exactly, a blank line between each;
         - `review_excerpt` "Tisha is not just a designer or developer. She is a creative
           partner who brings clarity, excellence, and heart to the entire process.";
         - `rating` 5; `featured` ticked; `display_order` 3;
         - `client_headshot` the uploaded photo; `review_date` day-first (e.g. 01/12/2026).

         **Publishing makes it live at once** (the REST API returns only published posts).
      5. Verify production: 3 homepage cards (Robin with 5 stars); 3 featured reviews with Robin
         full width. To roll back, switch Robin's review to Draft (immediate); no deploy is needed.
    - **The original audit and plan:** A separate branch and PR after
    PR #31; it also carries item 32. The owner will add Robin's review in WordPress **after**
    the code is deployed.
    - **How testimonials work today:** both the homepage and `/reviews` are **dynamic**, from
      WordPress (`reviews` post type with ACF) via `netlify/functions/reviews.js` →
      `/api/reviews` → `services/reviews.service.ts` (`fetchReviews`). Nothing is hard-coded.
      Live today: 2 reviews (Bridget Phifer, Living Better Life, id 139; Marlene Fenton,
      Angel City Massage, id 122). ACF fields: `reviewer_name`, `reviewer_role`,
      `reviewer_company`, `project_context`, `rating`, `featured`, `review_excerpt`,
      `review_text`, `client_headshot` (WordPress media URLs on `cms.brightpathwebstudio.org`),
      `review_date` (day-first, e.g. `16/01/2026`). The REST schema doesn't expose ACF field
      types; check `review_text`'s type in ACF.
      - **Homepage** (`ReviewWidget.tsx`): every review as a `ReviewCard` with
        `review_excerpt` (or the first 180 characters of `review_text`) and "Read more" →
        `/reviews`, `grid-cols-1 md:grid-cols-3`. Byline is `role • company`.
      - **`/reviews`:** `splitFeaturedReviews` features up to 2 reviews chosen by the
        hard-coded `FEATURED_AUTHORS = ['bridget', 'marlene']`; the ACF `featured` flag is
        read (`Review.featured`) but ignored. Featured cards: `lg:grid-cols-2`, full quote.
        The rest: `ReviewCard` grid `md:grid-cols-2 lg:grid-cols-3`. Today's code would put
        Robin alone in that grid (424×1306 px at 1440).
      - **WordPress publishing is live immediately** (no deploy): keep Robin as a draft
        until the code ships.
    - **Robin's testimonial (preserve exactly):** `src/data/caseStudies/awestruckIntelligence.ts`,
      `testimonial`. Heading (`quoteTitle`) "Why Hire Tisha in the Age of DIY Website Builders
      and AI?"; **11 paragraphs** (an earlier note said 13; that was wrong); `author` "Robin
      Walsh"; `role` "Founder, AweStruck Intelligence"; straight quotes, spaced em dashes.
      Photo: local `public/images/case-studies/awestruck/robin-profile.png` (400×400,
      196 KB), **no Cloudinary copy** (BrightPath's account 404s; Robin's `ddquft3sh` belongs
      to the AweStruck site). Upload it to WordPress media like the other headshots. **The
      case-study testimonial itself stays as it is.**
    - **Planned decisions (owner, Nov 30, 2026):**
      1. **Paragraphs and entities.** `stripHtml` in `reviews.service.ts:47` replaces all
         whitespace with one space, and stripping `<p>` tags would merge them too. Plan:
         convert `</p>`, `<br>` and blank lines to breaks, strip tags, decode entities, split
         into a `paragraphs: string[]`, and render each as **plain text through React**
         (never `dangerouslySetInnerHTML`). Keep the homepage excerpt behaviour unchanged. Add
         a unit test.
      2. **Featured by the WordPress field**, not names. Migration: **Bridget's `featured` is
         `true`, Marlene's is `false`**, so tick Marlene's checkbox before (or as) the code
         ships, and fall back to the current name list when no review is flagged, so nothing
         drops out. Labels already come from `project_context`.
      3. **Investigate optional ACF fields** for a testimonial heading (Robin's `quoteTitle`
         has none) and a display order (WordPress returns newest first, so Robin would lead).
      4. **No invented star rating.** The case study has none and the homepage `ReviewCard`
         shows stars; investigate supporting reviews without a rating (hide the stars).
      5. **Layout:** featured reviews in two columns from 1024px; an odd final card spans the
         full width; constrain the quote to a comfortable reading width. Measured with a mock
         (test browser only): a full-width Robin is 1336×738 at 1440, 960×906 at 1024;
         below 1024 everything is one column (704×1046 at 768).
      6. **Homepage:** investigate a limit of three testimonials plus a link to all reviews
         (a fourth would wrap; cards are 208px wide at 768 even today).
      7. **Item 32** (featured card surface) ships in the same PR.
    - **WordPress fields for Robin:** `reviewer_name` Robin Walsh; `reviewer_role` "Founder,
      AweStruck Intelligence"; `reviewer_company` blank (the byline would otherwise repeat
      "• AweStruck Intelligence"); `project_context` AweStruck Intelligence (label "Featured
      Endorsement • AweStruck Intelligence"); `review_text` the 11 paragraphs as plain text
      with blank lines between; `review_excerpt` in Robin's exact words (owner's choice);
      `rating` only if Robin actually gave one; `client_headshot` the uploaded photo;
      `review_date` day-first; `featured` ticked.
    - **Planned order (owner, Nov 30, 2026):**
      1. Finish PR #31 and verify production.
      2. This testimonial PR (items 32–33).
      3. WordPress updates (Marlene's `featured`, any new fields) and publish Robin's
         review, after the code is deployed.
      4. Dale Tiffany content refresh (item 31).
      5. Case Study Visual Refresh (item 30).

34. **Services "Our Process" phase flip cards: interaction cues and accessibility. COMPLETE:
    released Dec 1, 2026 in PR #40 (`5f7ee52`, production deploy `6b0e354ef3150e32717760ca`),
    verified on production; the owner tested the preview on a physical iPhone.**
    - **As built** (`FlipCard.tsx`, `FlipCard.css`):
      - the shown face is React state (`is-flipped`); one `onClick` on the card container
        toggles it, so every tap toggles exactly once whichever face is hit mid-turn; mouse
        hover flips via `pointerenter`/`pointerleave` with `pointerType === 'mouse'` only (no
        CSS `:hover` flip, so no sticky hover on touch); `touch-action: manipulation`;
      - cues: "Explore this phase" (front, absolute, 10px above the bottom; front
        `padding-bottom: 30px`) and "Flip back" (back), real buttons with lucide
        `RotateCw`/`RotateCcw`; names include the phase (visually hidden); front button
        `aria-expanded`/`aria-controls`;
      - hidden face: `aria-hidden`, controls `tabIndex={-1}`, `pointer-events: none`, and
        `visibility: hidden` switched at 325ms (half of the 650ms turn). **WebKit (Safari, every
        iOS browser) drew the back face, mirrored, over the front** with `backface-visibility`
        alone, on production too; the visibility swap fixes it. Focus follows the flip once the
        new face is visible (340ms, short retry);
      - "Let's Talk" is one `<Link>` (was `<button>` inside `<Link>`), `stopPropagation`;
      - focus rings: theme gold on the front; midnight on the dark back, cream on the light back
        (the CTA ring was midnight on `#846300`, 2.83:1, now cream 5.18:1);
      - reduced motion: instant swap;
      - **gold border and glow restored** (owner, Nov 30; reverses the Aug 15 "no glow" for
        these six cards only): `border: 1px solid hsl(var(--primary) / 0.5)` and
        `box-shadow: 0 0 8px 0 hsl(var(--primary) / 0.45)` on both faces, the Portfolio card
        recipe resolved per theme; 3px radius and 220px height unchanged;
      - removed a per-render `console.log` and the dead `group-hover:rotate-y-180`.
    - **Known:** Phase 6 at 1024px has a 4px gap between its description and the cue (no
      overlap). The back titles are blank because `back_card_title` is empty in WordPress.
    - Evidence: `~/BrightPath-evidence/2026-11-30/item34-flip-cards/` (`preview/`, `webkit/`,
      sheets); release checks in `../release-pr39-40/`. The original investigation follows.
    Only the six WordPress-driven phase cards (`src/components/ui/FlipCard/FlipCard.tsx`,
    `FlipCard.css`, rendered by `FlipCardContainer` in `ServicesPage.tsx`), not the other
    Services cards.
    - **Findings (deploy preview, measured):**
      - the flip is **hover-only CSS** (`.flip-card-container:hover .flip-card`); no click
        handler, nothing focusable on the front, no visible hint that the cards flip;
      - **keyboard:** Tab skips the fronts and lands on the six hidden back-face "Let's Talk"
        links, **two tab stops each** (`<Link><button>` nested controls); focus sits on
        invisible controls and the card never flips;
      - **touch** (emulated iPhone, Chromium): the first tap flips (sticky hover); tapping
        again or elsewhere doesn't flip back, so the back's "Tap to flip back →" line is
        false. Real iOS Safari still needs checking;
      - **reduced motion:** the 0.65s flip isn't disabled;
      - the unused `group-hover:rotate-y-180` class has no `group` parent.
    - **Plan (owner-approved approach):**
      1. **Visible cues:** a rotate icon plus "Explore this phase" pinned 10px above the
         bottom of each front (front `padding-bottom` about 30px), the same position on all
         six cards. On the back, the existing "Tap to flip back →" line becomes icon plus
         "Flip back". Optional intro line under the section lede: "Select each phase to
         discover what goes into building your website." (`.services-body`).
      2. **Accessible buttons:** both cues are real `<button type="button">`s. The **whole
         card isn't a button**, because the back holds the "Let's Talk" link. Tapping elsewhere
         on a face may also flip it (a pointer convenience on a non-focusable element).
         Phase-specific accessible names: visible text plus visually hidden phase, e.g.
         "Explore this phase: Research & Planning"; the front button gets `aria-expanded` /
         `aria-controls` for the back.
      3. **Reliable touch:** a `flipped` state toggles an `is-flipped` class; hover-flipping is
         limited to `(hover: hover) and (pointer: fine)`, so touch uses the explicit buttons.
      4. **Keyboard and focus:** Enter/Space flips (native button). Focus moves to "Flip
         back" after flipping, and back to "Explore this phase" after returning. Visible focus
         rings: theme gold on the front, midnight/cream on the back.
      5. **Hidden face:** `aria-hidden` plus `tabIndex={-1}` on its controls (not `inert`,
         which would block mouse clicks on a hover-revealed back).
      6. **No nested controls:** the back CTA becomes a single `<Link className="flip-card-cta
         …">` with identical styling.
      7. **Reduced motion:** `@media (prefers-reduced-motion: reduce) { .flip-card {
         transition: none; } }` (instant swap).
      8. **Cue colours per face** (mocked in a test browser, Nov 30): front light `#846300`
         5.44–5.49:1 (lowest pixel 4.98), front dark `#F2C94C` ≥ 10.7:1 (lowest 9.17). The back
         face **is** gold, so its cue takes the face label colour: cream on `#846300` 5.18:1
         (light), midnight on `#F2C94C` 11.07:1 (dark). Gold-on-gold would be invisible.
    - **Must verify when built:**
      - the **tight Phase 6 spacing at 1024px: a 4px gap** between its text and the cue (other
        widths: 39–48px at 390, 28–36 at 768, 16–28 at 1440). Card width is 174px at 1024,
        and descriptions are already `line-clamp-2` truncated there;
      - **hover and button interactions don't conflict:** mouse hover still flips; a click on
        "Explore" while hovering, mouse-out after a click, and keyboard focus during hover all
        leave a consistent state;
      - touch on real iOS Safari and Android; keyboard order (one stop per visible control);
        screen-reader names; focus rings; reduced motion; both themes at 390/768/1024/1440;
        dark mode otherwise unchanged; phase content stays WordPress-driven.
    - **Preserve:** phase titles, content, icons, artwork, card dimensions (220px tall) and the
      flip animation. Estimated scope: `FlipCard.tsx`, `FlipCard.css`, one line in
      `ServicesPage.tsx`, about 60–90 lines.

35. **Services hero: lighthouse hidden under the navigation below 1024px, and the light desktop
    finial under it too on desktop: always in light, on shorter heroes in dark (pre-existing;
    found Nov 30, 2026). COMPLETE: all three corrections owner-approved and released Nov 30,
    2026 in PR #35 (`a35b0bf`, production deploy `6b0d91711c21df357bd5b7ed`), verified on
    production.**
    As built (CSS only, `globals.css`; no markup, artwork, Cloudinary, colour, overlay or filter
    changes):
    - **Below 1024px:** `.services-hero` is a flex column and `.services-hero__media` has
      `order: 2`, so the band follows the copy. Band `height: max(16.5rem, 53.4vw)` is never
      shorter than the image's 1717:916 ratio, so `cover` only crops the sides;
      `object-position: 70% 0%`. Mask opaque by 9% (0.55 at 4%, 0.9 at 7%); the bottom fade runs
      from 82%. The existing scrim stops were shortened (top: ground → 0 at 6%; bottom: ground →
      0.45 at 10% → 0 at 26%). Copy padding `7.5rem 1.4rem 1.5rem`.
      - Measured at 320/375/390/430/768/820/1023, both themes: the finial, lantern, beacon and
        base are all in the band, with no vertical crop (it was cropped 21–52px at 768–1023);
        header → eyebrow 38px (it was 294–454px); CTA → band 24px; no overflow. Contrast: 0
        failures.
    - **Light desktop (≥ 1024px), light only:** the light art's finial sits 6.5% down the image
      (dark: 12%), and the panel is height-bound, so `object-position` has no vertical slack.
      The finial was at y 41–94, under the 82px header at every size except 2560×1440 (12px).
      Fix: `container-type: size` on `.services-hero__media` and `box-sizing: border-box;
      mask-origin: border-box` on `.services-hero__img` (both themes, ≥ 1024px), plus
      `html.light .services-hero__img--light { padding-top: max(6cqh, calc(116px - 7cqh)); }`.
      The picture is drawn lower and about 6–11% smaller,
      with the same proportions, inside the same box, so both mask fades are unchanged.
      - Finial clearance below the header now matches dark: 27px at 1440×900 (dark 26), 49 at
        1920×1080 (48), 92 at 2560×1440 (91). It's never less than 26px at short heights
        (1024×600, 1280×600, 1440×700, 1920×800, 2560×1080). Headline, eyebrow and CTA
        positions are unchanged.
    - **Dark desktop, shorter heroes only (owner-requested Nov 30, 2026, same PR):** the dark
      finial (12% down) cleared the header by less than 26px whenever the hero was under about
      900px tall: 1024×600 (−6px), 1280×600 (−1), 1280×720 (4), 1440×700 (2), 1024×768 (10),
      1280×800 (14) and 1920×800 (14).
      - Fix: `html.dark .services-hero__img--dark { padding-top: max(0px, calc(122.7px -
        13.637cqh)); }`. The padding is 0 from a 900px-tall hero up, and on shorter heroes it
        holds the finial at 108px (82px header + 26px).
      - The `container-type: size` on `.services-hero__media` and the border-box
        sizing/`mask-origin` on `.services-hero__img` are shared by both themes at ≥ 1024px.
      - Now 26px at all seven of those sizes, with the image 2–6% smaller.
      - 1440×900 (26px), 1920×1080 (48), 2560×1440 (91) and 2560×1080 (48) are
        pixel-identical to before.
    - **Unchanged (verified):**
      - the stacked widths are identical to the approved mobile/tablet build;
      - light desktop is identical to its approved correction;
      - headline, eyebrow and CTA positions are identical at all 11 desktop sizes in both themes;
      - the homepage hero and other routes are untouched (72-load sweep).
    - **Contrast-tool note:** on the desktop hero the scanner reports the eyebrow at 1.3–1.6:1
      (light) and 4.43:1 (dark, 1280/1440) on `main` and the branch alike. That's an artefact: the eyebrow's box is 1232px wide and
      runs into the artwork. The glyphs sit on the plain ground at 5.20:1.
    - Evidence: `~/BrightPath-evidence/2026-11-30/item35-services-hero/` (`fix/`; tools in `../tools/`).
    - **Follow-up, Dec 1, 2026 (PR #40, owner-approved after physical iPhone testing):** the
      band's top edge under "Let's Talk" read as a hard line.
      - **Below 1024px, both themes:** the band mask is now a 72px eased top fade plus an 88px
        eased bottom fade (smoothstep stops), with a narrow ellipse (4.5% × 38% at 79% 40%) that
        keeps the finial and lantern clear. In effect for **dark** mode.
      - **Light mode, every width:** the photo is the owner's Photoshop-feathered **transparent**
        export on Cloudinary, `brightpath/about-page/lighthouse-hero-light-feathered_pgqxl6`,
        version **`v1796090837`** (1718 × 915, real alpha; an earlier `v1796090051` upload was
        flattened onto champagne). The `<img>` loads `f_avif,q_auto:good,w_1718,c_limit` (57 KB,
        alpha kept) and switches once to `f_auto` (transparent WebP 285 KB, lossless on
        Cloudinary, or PNG) on a decode error. A React-built `<picture>` made Safari download
        both, so it isn't used. Full size at every width: `cover` draws it about 1,690px wide on
        a 1440×900 desktop.
      - Light CSS masks are **off** for that photo at every width
        (`html.light .services-hero__img--light`); the light scrim is **none below 1024px** (it
        only paled the rocks); desktop keeps its approved scrim, which blends the left edge the
        panel crops away (without it, a hard vertical edge).
      - **Rollback:** `public/images/lighthouse-hero-light.webp` is kept; restoring it means
        pointing the `<img>` back at it and restoring the light mask/scrim rules (code change).
      - Measured (steepest row-to-row step, light): phones top edge 5.7 → 3.6–3.7, into "What I
        Build" 6.6–9.3 → 4.3–5.2; 768 top 4.4 → 2.3, bottom 8.2 → 3.7. Section, band and button
        positions and page heights unchanged. Dark at 1024/1440 pixel-identical.
      - At 768px the photo's own side feathers show (a soft-edged picture on champagne, not a
        full-width band); accepted by the owner.
      - Evidence: `~/BrightPath-evidence/2026-11-30/hero-feather/` (CSS feather) and
        `../hero-feathered-photo/` (Photoshop photo).

    Original findings and plan:
    - **Pre-existing:** since `fb8b2be` (Aug 15, 2026). Production (`6b09c7be…`) and the PR #31
      preview measure identically at 10 viewports. PR #31 only recoloured the light
      `.services-hero__scrim`.
    - **Cause:** below 1024px the CSS (`globals.css`, the `max-width: 1023px` block after
      ".services-body") says "the photo becomes a band under the copy, the same recomposition
      the homepage hero uses". But `ServicesPage.tsx` renders `.services-hero__media` (line
      140) **before** `.services-hero__inner` (line 164), and the block layout keeps DOM order.
      So the photo band sits at the **top** of the page, under the fixed 82px navigation bar.
    - **Measured** (dark; the light image uses the same rule; source 1717×916, `object-position:
      72% 40%`): at 390×844 the roof tip is at y 35, the lantern top at 44 and the light at 59;
      at 768×1024 they're at 34, 49 and 73. **All behind the 82px header**, inside the band's
      top fade (transparent → opaque by 46%). Only the tower shows.
    - **Unnecessary spacing:** the copy below the band keeps `padding-top: 7.5rem`, which
      assumes it starts under the navigation bar, so there's a large gap between the artwork
      and the eyebrow/headline.
    - **Desktop is fine, preserve it:** at ≥1024px the photo is the right-hand panel
      (`object-position: 72% 42%`) and the whole lighthouse clears the header (roof tip y 97 at
      1280×720, 122 at 1440×900, 146 at 1920×1080, 194 at 2560×1440).
    - **Proposed correction (below 1024px only):** copy first, artwork band below, as on the
      homepage hero. For example, make `.services-hero` a flex column and give
      `.services-hero__media` `order: 2` (or swap the DOM order and keep the desktop absolute
      panel), then re-balance the copy padding (top padding for the header; less bottom
      padding) and re-check the band's `object-position`, mask and scrim so the lantern, roof
      and finial sit inside the opaque part of the band.
    - **Preserve:** desktop layouts at 1024px and above; both themes; the two images and
      their proportions (no new art, no crop changes beyond positioning); approved colours,
      scrims and type.
    - **Verify:** the **entire lighthouse** (finial to base) visible, clear of the header
      and not lost in the fade, at representative phone and tablet widths (375, 390, 430,
      768, 820, 1023) in both themes; heading/lede contrast; no layout shift at 1024; page
      heights; dark and light desktop pixel-identical. **Visual approval by the owner before
      merging.**

## Project Overview

Portfolio website for Tisha Di Fresco / BrightPath Web Studio LLC. Built with React + TypeScript + Vite + Tailwind CSS + Framer Motion.

## Tech Stack
- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, Framer Motion for animations
- **CMS Integration**: WordPress REST API for some content (flip cards on Services page)
- **Hosting**: Netlify
- **Images**: Cloudinary for optimized delivery
- **Analytics**: GA4, U.S. visitors only. On `feature/newsletter-signup` (not yet on `main`)
  it loads only on the production hostname, after a device time-zone check and a Netlify
  region check, with advertising storage denied. See "Contact form, Analytics and newsletter"
  below. On `main`, GA4 has recorded nothing since March 2026 (see Known issues)
- **Prerendering**: `vite-plugin-prerender` + Puppeteer, 12 static routes (see below)
- **Local dev**: `npm run dev` (Vite, :5173) has no Netlify functions, so `/api/phases` and
  `/api/reviews` fail there. To review the WordPress-driven phase cards or reviews, run
  `npx netlify dev` (:8888) — it pulls `WORDPRESS_API_URL`/`WORDPRESS_APP_PASSWORD` from the
  linked Netlify site, no `.env` needed. The global `netlify` binary isn't on PATH; use `npx`.
  Exception: the new contact form needs `CONTACT_SCRIPT_URL` / `CONTACT_SHARED_SECRET` for a
  **TEST** Apps Script deployment in a gitignored `.env` (see "Environment variables").
- **Tests**: `npm test` runs Node's built-in test runner on `tests/*.test.js` (no extra
  dependencies). It covers the Netlify functions, an emulated Apps Script and the shared
  origin validator. There are no UI unit tests; browser checks are done ad hoc with Puppeteer.
- **Decision log**: detailed approved decisions and deferred items live in
  `.claude/agent-memory/brightpath-project-steward/` (index: `MEMORY.md`). This file is the
  overview; check there before reopening anything marked approved.

## Key Design Patterns
- **Theme**: Light/dark mode via `useAppStore` (Zustand)
- **Responsive**: Mobile-first, breakpoints at `md` (768px) and `lg` (1024px)
- **Typography**: Poppins for headings, Lato for body, Open Sans occasionally
- **Colors**: Midnight blue `#1A2238`, near-black ground `#0A0F18`, warm cream ground
  `#FAF6EF`. **One gold per theme** — dark `#F2C94C`, light `#846300`. Both are driven
  by the `--primary` token so every gold role resolves from a single value. See
  "Gold System" below; do not reintroduce per-role gold shades. On light
  surfaces inside a dark page, the surface picks the gold: see "Surface-based gold".
- **Text on mobile**: 14px (`text-sm`) for paragraphs, `leading-normal` for tighter line spacing

## Important Files
- `src/pages/AboutPage.tsx` - Hero (scroll-based grayscale on desktop, copy scrim,
  "Founder & Frontend Engineer" role line), My Journey timeline, Selected Work, Why Work
  With Me, grouped Skills, closing CTA + GitHub/LinkedIn row. My Journey, Why Work With Me
  and the closing CTA share the approved timeline-artwork background (see "About page
  backgrounds" in the Oct 5 section). `RESUME_URL` is deliberately `null` — see "Recent
  Session Work (October 5, 2026)"
- `src/pages/HomePage.tsx` - Hero injected via Vite plugin for LCP optimization; renders
  `ClarityHero` itself only when the static hero is absent (see below). Also wires the
  section background classes (`home-services`, `home-reviews`, `home-story`)
- `src/components/ClarityHero.tsx` - **Load-bearing React copy of the static hero**
  (`STATIC_HERO_HTML` in vite.config.ts). The static hero only ships in the `/` HTML, so a
  visitor who enters on any other page and navigates home sees *this* component instead.
  Any drift between the two makes the homepage look different depending on the entry page.
  Edit both together and keep `id="hero-clarity-static"` and the `.studio-hero*` classes.
  Not a Tailwind manifest — the hero uses dedicated CSS classes
- `src/styles/globals.css` - Carries the whole approved visual system: the `--primary`
  gold token per theme, `.studio-hero*`, `.studio-cta*`, `.nav-link*` / `.nav-cta`,
  `.home-*` homepage backgrounds, `.services-*` / `.services-atmos*` Services
  backgrounds, `.site-footer`, `.text-brand-gold`
- `src/components/ui/FlipCard/FlipCard.css` - Flip-card faces. The light back face uses
  the light theme gold and overrides the markup's hard-coded `text-[#10192b]` to cream,
  because midnight type measures only 2.83:1 on that gold
- `vite.config.ts` - Static hero HTML (`STATIC_HERO_HTML`) injection, hero-stripped `app.html`
  fallback, prerender config, Chrome resolution, build-time verification
- `src/pages/ServicesPage.tsx` - Services, process flip cards, pricing
- `src/pages/PortfolioDemoPage.tsx` - Portfolio grid with case study views
- `src/pages/ContactPage.tsx` - Contact form. **On `main`** it posts straight to Google
  Apps Script (`no-cors`, can't confirm success). **On `feature/newsletter-signup`** it
  posts to `/api/contact-inquiry` and shows success only after a confirmed save. On both, the
  honeypot is `bp_contact_extra`, and Send is disabled in the prerendered HTML (`IS_PRERENDER`)
- `netlify/functions/contact-inquiry.js` + `google-apps-script/contact-form-handler/` -
  Contact form v2: Netlify Function → Apps Script v2 (`Code.gs`, rollout guide in its README)
- `netlify/functions/newsletter-subscribe.js` + `src/components/NewsletterSignup.tsx` -
  MailerLite signup in the footer, off unless its flags are set (`NEWSLETTER-SETUP.md`)
- `netlify/lib/allowed-origin.js` - Strict Origin check shared by the contact and newsletter
  functions. It lives outside `netlify/functions` so Netlify doesn't deploy it as a function
- `src/utils/analytics.ts` + `netlify/functions/analytics-region.js` - GA4 loader and its
  U.S.-only region check
- `src/config/pageBackgrounds.ts` - `PORTFOLIO_BACKGROUNDS`, the four Cloudinary artwork
  URLs (light/dark × mobile/desktop) shared by `/portfolio` and `/social-media`. Both pages
  apply them unveiled: `bg-cover bg-center bg-no-repeat md:bg-fixed`, with no overlays
- `src/config/contact.ts` - `BUSINESS`, the single source for public contact details and the
  business social URLs (`BUSINESS.social`, rendered via `SOCIAL_LINKS` in the footer and on the
  Contact page). `index.html` JSON-LD, including `sameAs`, must be kept in sync by hand. The
  About page's GitHub/LinkedIn are Tisha's **personal** profiles and stay separate
- `src/components/legal/` - Shared layout for the Privacy Policy and Terms of Service
- `src/components/PageMeta.tsx` - Per-route title/description/canonical/OG/JSON-LD; also fires the `prerender-ready` signal
- `src/utils/isPrerender.ts` - `IS_PRERENDER` flag: build-time snapshot vs. real visit
- `netlify.toml` / `public/_headers` - SPA fallback to `/app.html`, `PUPPETEER_CACHE_DIR`, cache rules

## iOS Safari Considerations
- `background-attachment: fixed` doesn't work on iOS - use `md:bg-fixed` instead
- Timeline line/dot hidden on mobile (`hidden md:block`)

## Static Prerendering

12 deterministic routes are rendered to static HTML at build time so crawlers (especially
AI crawlers, which don't run JS) get real content. `/services` and `/reviews` are
**deliberately excluded** — they fetch live data from the Netlify functions behind
`/api/phases` and `/api/reviews`, so a snapshot would bake in stale content.

**Rules to preserve when touching any of this:**

- **Never use `hydrateRoot`.** `main.tsx` always calls `createRoot`, even when `#root`
  contains prerendered markup. A DOM snapshot is not `renderToString` output — it lacks
  the `<!-- -->` text-node separators and `<!--$-->` Suspense markers React 18 requires,
  so hydration always fails (minified errors #418/#423/#425) and React discards the tree
  and client-renders anyway.
- **`/app.html` is the SPA fallback, not `/index.html`.** A `writeBundle` hook copies the
  built shell to `app.html` before the prerenderer overwrites `index.html` with the
  rendered homepage. Falling back to `index.html` would serve homepage content on
  `/services`. Static files win over Netlify's catch-all, so `/about/index.html` is served
  directly.
- **`data-rh="true"` in `index.html` is load-bearing.** It hands those tags to
  react-helmet-async so it *replaces* them instead of appending duplicates. Only tag what
  `PageMeta` always emits — tagging `og:type`/`og:site_name`/`twitter:card` would let
  Helmet delete them.
- **The inline theme script in `index.html` must stay inline** and must not be folded into
  the Zustand store — see the theme note under Known Issues.
- **The prerenderer needs a real Chrome.** Puppeteer's postinstall hook gets suppressed
  (`npm ci --ignore-scripts`, npm allow-scripts gating), so `vite.config.ts` installs the
  browser explicitly at build time and preflights a launch. `PUPPETEER_CACHE_DIR` is set in
  `netlify.toml` so it's cached between deploys.
- **`verifyPrerender` fails the build on purpose** if routes are missing, `#root` is empty,
  metadata is duplicated, or a canonical doesn't match its route. `vite-plugin-prerender`
  swallows its own errors, so this is the only thing standing between a broken prerender
  and a silently un-prerendered deploy. `SKIP_PRERENDER=1` skips prerender *and* the check
  together. It has failed once intermittently on Netlify (Oct 5, 2026, `/privacy-policy`,
  passed on retry with no changes) — see that session's notes before "fixing" anything.
- **Scroll animations need `revealFrom()`.** `whileInView` reveals emit `opacity: 0` into
  the snapshot, which is invisible to crawlers that never scroll. `revealFrom()` in
  `AboutPage.tsx` returns `false` during the snapshot (via `IS_PRERENDER`) so the settled
  state is emitted; visitors still get the animation. Apply the same pattern to any new
  `whileInView` section carrying meaningful copy.
- **The static homepage hero ships only in the `/` HTML.** It's injected into the shell
  before `#root`, and used to stay in every other route's HTML as `display: none` — which
  still handed crawlers the homepage `<h1>` ("Websites That Work Beautifully.") as the first
  heading of /about, /services, etc. Now `StaticHeroRouteGate` (App.tsx) *removes* it during
  the prerender snapshot on non-home routes, and `snapshotSpaFallback` writes `app.html`
  with `STATIC_HERO_HTML` stripped (it throws if the string isn't found). At runtime the gate
  still hides/shows the hero on in-app navigation, and HomePage renders `ClarityHero` when
  the static copy is missing. `verifyPrerender` fails the build if `/` lacks the hero, or
  any other prerendered route or `app.html` contains it.

## Homepage Visual System (approved — treat as the baseline)

Completed and approved across Aug 11–12, 2026; committed as `7927270`. The homepage is
the visual reference for the rest of the site. Don't redesign any of it without agreeing
the change first.

**Hero.** Left-aligned studio layout: copy left, workspace photograph right. The photo is
`public/images/brightpath-hero-image.webp` (96 KB, 1672×941) — the production asset. The
current approved treatment uses it as-is; visual blending is handled in CSS via a
two-gradient `mask-image` plus a scrim, so the left edge dissolves into the ground and the
top/bottom soften. Below 1024px the composition *recomposes* — the photo becomes a band
beneath the copy rather than shrinking, because a portrait-tablet side panel makes
`object-fit: cover` magnify the laptop past a natural crop.

**Theme grounds.** Dark: near-black `#0A0F18`. Light: warm cream `#FAF6EF`. Light is not an
inversion of dark — the image grade, scrim direction and gold values all differ.

**Header / nav / CTAs.** Header background matches the hero at `#0A0F18`. Active route is a
1px gold hairline the width of the label plus a gold text shift, via `NavLink` (which also
sets `aria-current="page"`). Browser-default blue focus rings are replaced by palette rings.
The hero secondary stays a text link with a pseudo-element rule. A mid-blue header was
trialled against four candidates and **rejected** — it broke the midnight/gold/cream
palette. Don't re-propose it. CTA colour is covered under "Gold System" below.

**Section backgrounds.** The alternating horizontal-band effect is gone. Artwork sections
(`home-services`, `home-reviews`) keep their original artwork, graded in CSS via `filter` and
feathered into the ground at both edges. Flat-slab sections (`home-work`, `home-story`) became
shallow gradients that lift a few values mid-section, each opening with a faded gold hairline.
The rhythm is artwork-section → gradient-section, so sections stay distinguishable through
artwork and depth rather than colour steps. Grading and feather values were revised on
Aug 15 — see "Background System" below for the current numbers.

**Footer.** `site-footer` is part of the same system: a gradient that deepens toward the
bottom (so the page reads as closing out, not banding), with the same hairline instead of the
old grey `border-t`. It's global, so this treatment appears on every route.

**Typography emphasis.** The legacy yellow→orange clipped gradient is retired *on the
homepage*. `BrightPathGradientTitle` gained an optional `emphasis` prop:
`'gradient'` (default — every other call site is unaffected), `'solid'` (one theme-aware gold
via `.text-brand-gold`), `'none'` (no emphasis at all). `'none'` exists because omitting
`gradientWords` makes the component gradient the *entire* title. Section headings use
`'solid'`; service-card and project titles use `'none'`, leaving the gold icon and the
Featured badge as each card's accent. In light mode the emphasis word *is* still gold, so
`'solid'` continues to produce a visible shift in both themes.

## Gold System (approved Aug 15, 2026 — ONE GOLD PER THEME)

**This is the rule: each theme has exactly one gold, used for every gold role.** Do not
create per-role shades (display gold vs. small-text gold vs. button gold) to optimise
individual elements. Visual consistency beats per-element optimisation. Both values are
set on the `--primary` token, so `bg-primary` / `text-primary` / `border-primary` and every
opacity modifier resolve from the single value automatically.

| Theme | Gold | Token | Label on a gold fill |
|---|---|---|---|
| Dark | **`#F2C94C`** | `--primary: 45.2 86.5% 62.4%` | `#1A2238` (10.13:1) |
| Light | **`#846300`** | `--primary: 45 100% 25.9%` | `#FAF6EF` cream (5.18:1) |

`.text-brand-gold` resolves to `#846300` (base) and `#F2C94C` under `html.dark`.

**Both golds cover the same roles**: display emphasis text, section emphasis words, hero
eyebrow, active nav label + indicator hairline, focus rings, primary CTA fills, gold
borders, section hairlines, card and pill accents, icons, footer brand treatments, badges.

**Why light mode is a deeper mustard, and why that is deliberate.** `#F2C94C` measures
**1.47:1** on cream — it misses even the 3:1 large-text bar by half, so it cannot carry
light-mode text at any size. `#846300` is the deepest member of the brand gold family and
the only value that satisfies *every* role at once. It is an approved part of the light
identity, not a fallback.

**Do not reintroduce** any of: mustard text alongside bright-yellow buttons; separate
display-gold and small-text-gold tiers (`#9E6E04`/`#8C6103`, or the hue-corrected
`#A27B00`/`#846300` pair); navy-only emphasis across light mode; or several near-identical
golds. All of these were built and rejected during Aug 15.

**Primary CTAs use their theme's gold as the fill.** Light mode must **not** revert to
navy-filled primary CTAs — that combination was trialled and rejected, because deep-gold
emphasis text beside a bright-yellow or navy button made the theme read as two systems.
Hover darkens the same gold with `filter: brightness(0.88)` rather than declaring a second
value.

**The one unavoidable exception, and it is a label colour, not a second gold.** A light gold
fill cannot carry a navy label: `#1A2238` on `#846300` is 2.83:1. The constraints are
mutually exclusive — gold *text* on cream needs luminance ≤ 0.1666, a navy label on gold
needs ≥ 0.2492 (even black needs ≥ 0.175). So light-mode button labels are cream. Two
consequences follow from the same fact: the flip-card light back face overrides its
hard-coded `text-[#10192b]` to cream, and `html.light h1.text-primary` (the About hero name,
which sits on a *dark*, scrimmed photograph even in light mode) keeps `#F2C94C`, since a dark ground
takes the luminous value.

## Surface-based gold (owner decision Nov 25, 2026 — Contact page only so far)

**The surface an element sits on picks its gold, not the site theme.** This extends the
Gold System above. It was decided because the Contact page puts light cards on a dark page in
dark mode, where theme-based gold measured about 1.3–1.9:1.

| Surface | Emphasised title words (`gradientWords`) | Small labels, form labels, icons |
|---|---|---|
| **Light** (cream, gray-50, `#F3F4F6`, light artwork) | **Deep gold gradient** `#846300 → #604400` (`emphasis="deep-gradient"` → `.text-gold-deep-gradient`) | **Solid `#846300`** (`emphasis="solid"` / `.text-brand-gold`) |
| **Dark** (navy, near-black, gray-700, dark artwork) | The **original bright gold gradient** (`emphasis="gradient"`, yellow-500 → yellow-600), where it passes | Theme gold `#F2C94C` |

- **Contrast:** the deep gradient's weakest stop is `#846300`, so it is ≥ 5.07:1 on
  `#F3F4F6` and ≥ 5.34:1 on gray-50, which passes AA even for small text. `#604400` measures
  8.21–8.65:1. The bright gradient's weakest stop, yellow-600, measures 3.51:1 on gray-700,
  which passes only as **large text** (≥ 24px, or ≥ 18.66px bold), so keep it to headings.
  On any light surface it fails (1.2–2.8:1).
- **Selective highlighting stays.** Only the chosen words get the gradient. Small labels are
  solid, because a gradient across small type reads as uneven colour.
- **Light-ground cards keep the deep gold in dark mode too.** `.contact-light-card` scopes
  `html.dark … .text-brand-gold` to `#846300`. Theme-switched surfaces (the "Why Choose" box,
  the "Contact Us" heading on the artwork) pick `emphasis` by theme in the component.
- **Contact page (PR #27).**
  - Both cards are `#F3F4F6` in dark mode and gray-50 in light mode. The form card used to be
    gray-200 in dark mode.
  - Deep gradient: "Touch", "BrightPath" in the legal name, "Message"; in light mode only,
    "Contact" in the page heading and "BrightPath" in "Why Choose BrightPath?".
  - Solid `#846300`: the four card headings, the three form labels and the card icons.
  - Measured on rendered pixels at 375/768/1280 in both themes: all solid marks 5.07:1 (dark)
    and 5.34:1 (light); deep-gradient words 6.1–6.8:1. The light "Contact" heading rose from
    1.7:1 to 6.1:1; in dark mode it keeps the bright gradient at about 9.5:1.
- **Not yet rolled out elsewhere.** About 60 legacy-gradient headings remain site-wide (see
  Known issues). Extending this rule beyond the Contact page needs its own approval. Measure
  each surface; don't assume it from the theme.
- **Owner approved** the final Contact page design on Nov 25, 2026: the deep gradient, the
  matching card backgrounds, solid labels and icons, and the "Contact Us" heading
  correction. It shipped with PR #27.
- **Future enhancement, deferred by the owner on Nov 25, 2026: a site-wide gradient
  accessibility review.** Deliberately left out of the launch, so don't start it without
  approval.
  1. Inventory every remaining legacy-gradient heading and its actual surface in both themes.
  2. Measure rendered pixels at 375/768/1280.
  3. Apply this table where a heading fails.
  4. Reconcile the duplicate `src/components/portfolio/BrightPathGradientTitle.tsx`, which
     has no `emphasis` prop.
  5. Get visual approval page by page.
- **Not the metallic experiment.** The deep gradient stays within the dark end of the brand
  gold family. The rejected metallic gradient (below) fails on cream because of its light
  highlight.

## Background System (approved Aug 15, 2026)

**Principle: the artwork is part of the design language and must be clearly perceptible —
not reduced to a barely-visible texture.** It still sits behind the content hierarchy, but
do not fade it back without a specific design reason.

**Grades (current production values).**

```css
html.dark  .home-services__art,
html.dark  .services-atmos::before { filter: brightness(0.9)   saturate(0.82) contrast(1.12); }
html.dark  .home-reviews__art,
html.dark  .services-cta__art      { filter: brightness(0.87)  saturate(0.8)  contrast(1.11); }
html.light .home-services__art,
html.light .home-reviews__art,
html.light .services-atmos::before { filter: brightness(0.955) saturate(1.18); }
```

The old dark grade was `brightness(0.68) saturate(0.58)`, which removed a third of the
luminance and over 40% of the colour *before* any overlay landed; that is what made the
artwork imperceptible. **Light mode is now deliberately graded** — it used to be
`filter: none`, on the theory that cream-keyed artwork needed no help, but the artwork's own
low contrast against cream was the entire limit.

**Light grading must use `brightness`, not `contrast`.** The light artwork is near-white
with linework only a few values below the cream ground, so a contrast lift clips it all to
pure white. A trial at `contrast(1.14)` erased the topographic lines completely, dropping the
share of the section carrying visible artwork from 95% to 2%.

**Feathers.** Edge ramps end at **15–17%** of section height (they were 26–30%), which
roughly doubles the clear middle band. They still reach full ground colour at the boundary,
which is what keeps section joins seamless — shorten further only with measurement.

**Section-wide washes → localized copy protection.** The full-coverage diagonal navy dropped
from `0.34 / 0.10 / 0.36` alpha to `0.20 / 0.04 / 0.22`. Readability is bought instead with
`--services-copy-scrim`, an ellipse sized to the heading/lede block. Cards carry their own
surfaces and need no protection.

**Per-section fixes that must not regress:**

- **Tech Stack** had three reductions stacked in one place — a mask confining the artwork to
  the bottom edge, an `opacity: 0.62` multiplier, *and* the veil painting solid ground colour
  at exactly that edge. The `opacity` is gone and the mask now peaks mid-section
  (`background-size: 118% auto; background-position: center 62%`).
- **Our Process** artwork is `background-size: auto max(92%, 42.5vw); background-position:
  right top`. The previous fixed `-199px` lift sliced the compass rose against the section
  boundary. It is top-anchored so the rose stays whole; the heading is protected by a scrim
  centred on the heading line rather than by masking the artwork away.
- **Homepage Services on mobile** is reframed to `background-size: 165% auto;
  background-position: 24% 46%` (below `md`). At plain `cover` the portrait artwork put all
  its interest in the top third and read as having run out.

**Architecture — the two pages differ, keep the distinction.**

- **Homepage** uses real DOM layers: `.home-services__art` / `.home-reviews__art` (two each,
  swapped at `md` for portrait vs. landscape crops) plus a sibling `__veil` div.
- **Services** is pseudo-element based: `.services-atmos::before` is the artwork,
  `::after` is the veil, with the hairline riding as `::after`'s first background layer.
  The closing CTA is the exception and uses a real DOM layer, `.services-cta__art`.

**`.services-rule:not(.services-atmos)::before` — do not remove the exclusion.** Sections
carrying `.services-rule` draw their hairline with `::before`, but `.services-atmos` sections
already use `::before` for artwork. Without the `:not()`, the hairline's `height: 1px` wins
over the artwork's `inset: 0` and the artwork paints into a one-pixel strip — which is how
the Services backgrounds went invisible once before. Atmosphere sections get the same
hairline via the `--services-hairline` background layer instead.

**Atmosphere glows stay luminous in both themes.** The gold radial pools inside the veils and
scrims (`home-story`, `services-cta__scrim`, `services-atmos--build/process`) use
`rgba(242, 201, 76, …)` even in light mode. They are atmospheric light within the background
system, not UI gold, and are deliberately exempt from the one-gold-per-theme rule.

## Accessibility (conclusions from Aug 15 testing)

- **Measure against the actual rendered backdrop**, not the stylesheet — especially where
  artwork or scrims sit behind copy. Sampling the rendered pixels is how the light-mode
  homepage lede was found at 4.03:1 and how the "Process" heading was caught at 2.90:1.
- Two measurement traps that produced wrong answers during this work, both worth avoiding:
  hiding an element with `visibility: hidden` to sample its backdrop also removes *its own
  background* (this made a passing button look like a 1.22:1 failure); and a near-black
  coverage mask collides with the `#0A0F18` ground.
- **Thresholds**: normal text ≥ 4.5:1; large display text (≥24px, or ≥18.66px bold) ≥ 3:1;
  UI component boundaries and focus indicators ≥ 3:1. Purely decorative marks — hairlines,
  glows, aria-hidden icons beside a visible label — carry no requirement.
- **`#F2C94C` is excellent on navy (12.09:1) and unusable as text on cream (1.47:1).** That
  single fact is why the light theme has its own gold.
- Final light-mode measurements, worth keeping as a regression guard: gold text
  **4.73–5.58:1**; gold CTA fill with cream label **5.18:1** (hover 4.76:1); CTA boundary vs
  cream **5.18:1**. Dark-mode gold emphasis **11.10–12.39:1**; gold fill with midnight label
  **10.13:1**.
- Fixed during this pass: the homepage services lede (4.03:1 → passing, now uses
  `.services-body`), and every `text-primary` label on light grounds (was 1.54–1.74:1).

## Metallic Gold Gradient — EXPERIMENT ONLY, not production

A "signature gold gradient" was built and tested against real BrightPath typography, then
**not adopted**. Do not assume it is part of the design system.

```css
linear-gradient(110deg, #B8860B 0%, #D4AF37 22%, #F2C94C 46%,
                        #FFD966 54%, #D4AF37 67%, #A97C00 100%)
```

Findings: attractive on large dark-mode display type and strong on navy (min **5.16:1**,
max 14.04:1). On cream it fails badly — min **1.27:1** — and the limiting region is the
`#FFD966` highlight itself, so the very thing that reads as polished metal is the lowest-
contrast part. It also scales with the element box, not the type: the gradient line runs
399px across the hero accent but only 79px across "Beacon" at 390px wide, so the same
declaration reads as several different materials. Short words compress the ramp; multi-line
headings run the axis diagonally across the whole block and colour each line differently.

The test harness lives **outside the repo** in the session scratchpad. Keep it there.

## Parallax — discussed, NOT implemented

No **scroll-transform** parallax exists, and none was built on Aug 15. Note the separate,
older thing that does exist: `md:bg-fixed` (`background-attachment: fixed`) still ships on
AboutPage, ContactPage, PortfolioDemoPage and MultiPageFlowSection — desktop-only, because
it doesn't work on iOS. That is attachment-based and is not on the Homepage or Services
page. On AboutPage it is now an **approved** part of the design (Oct 5, 2026): the
timeline background with `bg-cover bg-center md:bg-fixed` on My Journey, Why Work With Me
and the closing CTA. That approval covers the existing attachment-based effect only — it
is not a green light for transform parallax.

If transform parallax is explored later, the two strongest candidates are
**Homepage Reviews** (`.home-reviews__art`) and the **Services CTA** (`.services-cta__art`),
because both are real DOM layers that can be transformed independently of their veils — the
`.services-atmos::before` pseudo-elements already carry tuned `transform`/`background-position`
maths and are poor candidates.

If implemented: subtle `translate3d` only, rAF-throttled passive scroll listener, gated behind
`prefers-reduced-motion: reduce`, disabled below `md` unless testing proves otherwise, and
**never `background-attachment: fixed`** (it does not work on iOS — see iOS Safari notes).

## Current Approved Visual State (as of August 15, 2026)

Do not reopen these without a specific reason:

- Homepage background visibility — **approved**
- Services background visibility — **approved**
- Light-mode background visibility — **approved**
- Dark-mode background visibility — **approved**
- Background clipping/cutoff issues from this pass (sliced compass rose, Tech Stack stacking,
  mobile Services framing) — **resolved**
- Light and dark gold systems (one gold per theme) — **approved**
- Primary CTA colour coordination with each theme's gold — **approved**
- Typography, layout, copy and component structure — **not intentionally redesigned** in this
  pass; the only type change was a colour correction to the homepage services lede
- Metallic gradient — **not production**
- Parallax — **not implemented**

## Contact form, Analytics and newsletter (October 19–20, 2026)

### Where things stand

> **Historical snapshot (Oct 19–20, 2026)**; it predates the later releases. For the
> newsletter, the code reached `main` with PR #23 on Oct 22, 2026 (`ff46a89`). The current
> newsletter status is under "Newsletter (MailerLite)" below.

- **Live on `main` / production**: `20b331a` (deploy `6ad7916293e90352aa2b531e`). Two small
  contact-form hotfixes shipped on their own branches and were verified with real
  submissions:
  - `ffd41b6` renamed the honeypot from `website` (which browser autofill filled, so the form
    faked success and sent nothing) to `bp_contact_extra`, with password-manager ignore hints.
  - `20b331a` disables the prerendered Send button via `IS_PRERENDER`. Before that, pressing
    Send before React took over submitted the form natively and put the visitor's name,
    email and message in the URL.

  The production Apps Script deployment was also corrected by the owner: its notification
  recipient pointed at an address on `brightpathwebstudio.com`, a domain that doesn't exist,
  and now goes to `contact@brightpathwebstudio.org`.
- **Committed locally on `feature/newsletter-signup`, not yet pushed or deployed**:
  - `e81ffb5`: contact details, Privacy Policy and Terms
  - `a867fd6`: Analytics fix and U.S.-only safeguards, plus `npm test`
  - `bb787c1`: contact form v2 and the shared origin validator
  - `b09e6c3`: the newsletter behind its flags

  None of this is live. Release follows the reviewed rollout plan: a deploy preview first,
  then production with explicit approval at each step.

### Contact form v2 — confirmed submissions

Browser → `POST /api/contact-inquiry` (Netlify Function) → Apps Script v2 (`Code.gs`) → 302 to
`script.googleusercontent.com` → JSON reply.

- **Success means confirmed.** The visitor sees "Thank you" only when the script replies
  `{ ok: true, code: 'saved' | 'duplicate' }` for the **same submission ID**. Never trust
  the HTTP status: Apps Script answers 200 even when the script throws.
- **Order of operations.** The script saves the row first (under a lock, deduplicated by
  submission ID), reads it back, then emails `NOTIFY_TO`. An email failure is recorded in
  the Sheet's Notification column; it doesn't fail the inquiry.
- **Spreadsheet formulas** (`=`, `+`, `-`, `@`, tab, CR) are stored as plain text.
- **On failure** (20 s browser timeout, 15 s script timeout) the form keeps the visitor's
  text and shows `contact@` and the phone number as alternatives. A retry reuses the
  submission ID; editing the message gets a new one.
- **Logs** carry submission IDs and outcome codes only, never names, emails or messages.
- **Apps Script properties**: `SHARED_SECRET`, `NOTIFY_TO`, `SPREADSHEET_ID` (required for
  the standalone production project; it's kept out of the repo), and `SHEET_NAME`
  (production: `Sheet1`). Production v2 runs in its own standalone project; the original
  project bound to the Sheet stays untouched.
  Requests without the shared secret are refused, so the public `/exec` URL can't be used
  to spam the Sheet.
- **Rule: test before replacing the working integration.** The live form still posts to the
  existing production deployment, which must stay active and untouched until v2 is proven.
  The replacement goes live as a **new** Apps Script deployment, never a new version of the
  existing one: v2 rejects requests without the secret, so updating the live deployment
  would break the live form. After a 48-hour watch, archive the old deployment. The full
  sequence and rollback are in `google-apps-script/contact-form-handler/README.md`.
  - All five checks passed against a separate TEST Sheet and TEST deployment on Oct 19–20:
    normal, duplicate retry, email failure, Sheet failure, formula injection.
  - Not yet run on Netlify's servers (deploy preview) or against production.

### Google Analytics — U.S.-only privacy safeguards (on the feature branch)

- **Root cause of the outage.** `gtag()` pushed a rest-parameter **array** onto `dataLayer`,
  and gtag.js only processes the `arguments` object. So **production GA4 has recorded
  nothing since `468f363` (March 2026)**; the fix is in `a867fd6`. Keep
  `dataLayer.push(arguments)` and its `eslint-disable prefer-rest-params` comment.
- **Load order.** Analytics loads only after the first interaction, and only if every check
  passes. Any failure means it doesn't load: fail closed.
  1. The hostname is `brightpathwebstudio.org` or `www.` (never localhost or deploy
     previews).
  2. The **device time zone** is one of the 29 U.S. IANA zones (plus legacy aliases). This
     is read on the device only. Non-U.S. zones, UTC, and missing or unrecognised values
     stop here without even calling the region check.
  3. `/api/analytics-region` returns `{ analytics: true }`. It's an **allowlist (`US` only)**
     based on Netlify's IP geolocation. Unknown locations, errors and timeouts mean no
     Analytics. The function stores nothing and returns no country.
- **Consent Mode.** `ad_storage`, `ad_user_data` and `ad_personalization` are denied
  everywhere. `analytics_storage` is denied by default and granted only for region `US`
  (Google's own location check). Google signals and ad personalization are off in the
  config; the GA property also has signals off, 2-month retention and Form interactions
  off.
- **Known limitation.** If our checks say U.S. but Google's location doesn't, Google still
  receives **cookieless** pings (`gcs=G100`, no cookies). This was tested and is disclosed in
  the Privacy Policy. Don't describe the setup as "zero Google requests for every non-U.S.
  visitor".
- **Never send form data.** Page addresses sent to GA keep only `project` and `utm_*`.
  `contact_submit` fires only after a confirmed save, via `loadAnalytics().then(trackEvent)`.

### Newsletter (MailerLite) — LIVE since Nov 26, 2026 (see "Resume Here" for current state)

- **Two flags.**
  - `VITE_NEWSLETTER_ENABLED=true` (compiled in at build time) renders the footer form.
  - `NEWSLETTER_ENABLED=true` (read by the function) accepts signups; otherwise the function
    answers "unavailable".
  - **Both take effect only on a new deploy.** Netlify gives each deploy the variable values
    from when it was built, so changing either one does nothing to the live site until you
    redeploy. The fastest rollback is republishing an earlier flags-off deploy, which takes
    effect instantly.
- **Double opt-in.** API signups rely on MailerLite's account-level "Double opt-in for API
  and integrations" setting, which is enabled. The function must **never send `status`**:
  `status: 'active'` skips confirmation.
- **Launch hardening (PR #23, `feature/newsletter-launch-hardening`):**
  - The function looks the address up first and **never writes to an address MailerLite
    already knows** (any status).
  - Every accepted signup gets the same reply (no enumeration).
  - Origin is required.
  - Signups under 3 s after the form appeared are ignored. The form waits out the rest, so
    people are never refused.
  - Unsubscribed or unconfirmed people need manual help to rejoin — an accepted trade-off.
  - An address removed with MailerLite **Delete** is restored with its **old status** when it
    is submitted again:
    - Unconfirmed comes back Unconfirmed, with a new confirmation email;
    - Active comes back Active **without** confirmation (verified Nov 16, 2026).

    Hence: Delete only Unconfirmed subscribers.
  - "Known" means anywhere in the **MailerLite account**, so someone in another group but
    not in BrightPath Updates is also left out. **Never auto-add them** (it would skip double
    opt-in). The log line records status plus `in-group` / `not-in-group` / `group-unknown`,
    never personal data. Enquiries are handled by hand, with consent kept as the person's own
    email: `NEWSLETTER-SETUP.md`, "Signup enquiries".
- **Production status: live since Nov 26, 2026, 03:12 UTC.** Both flags are `true` in
  Production only; the current deploy and rollback IDs are in "Resume Here". History: the code
  shipped to `main` with PR #23 on Oct 22, 2026 (`ff46a89`, deploy `6ada6341dbc60eb37fa3173d`)
  and stayed off, answering 503 with no band, until activation.
  - Per the owner on Oct 27, 2026: `MAILERLITE_API_KEY` (a production token) and
    `MAILERLITE_GROUP_ID` (**BrightPath Updates**) are set for **Production**, and the TEST
    values stay in Deploy Previews.
  - `NEWSLETTER_ENABLED` and `VITE_NEWSLETTER_ENABLED` are still **unset** in Production.
  - `CONTACT_*` has separate Production and Deploy Preview values.
  - **Nov 16, 2026:**
    - PR #26 merged (`4974213`, deploy `6afb454209385463bd75d2d0`). It adds the
      known-address log (status + `in-group` / `not-in-group` / `group-unknown`, 115 tests)
      and the "Signup enquiries" consent procedure.
    - Controlled server-flag-only window: deploy `6afb4bcfa57471cb75d72d10`, 18:31–18:58 UTC.
    - Rolled back by republishing `6afb4542…`; the flag is removed again (verified Nov 17).
    - **Result (verified Nov 25):** the address was not new. It had been confirmed in the
      TEST group on Oct 21 and was Deleted in MailerLite just before resubmitting. MailerLite
      **restored** it as Active (original opt-in, no new confirmation), added it to BrightPath
      Updates, and sent the welcome email.
    - The function behaved as designed: its lookup returns 404 for Deleted records.
    - **Rule: Delete only Unconfirmed subscribers;** remove Active or test accounts from the
      group instead. See `NEWSLETTER-SETUP.md`, "Deleted subscribers are restored, not
      recreated".
  - **Oct 27, 2026 controlled window** (`6ae10bf4…`, rolled back to `6ae1056e…` at 21:51 UTC):
    - the first attempt was silently dropped as "submitted too fast" (no numeric `elapsedMs`);
    - the retest succeeded end to end (see `NEWSLETTER-SETUP.md`, "Test log").
  - **Subscriber review (owner, Nov 16, counts only):**
    - TEST group: 3 Active, 2 Unconfirmed, 1 Unsubscribed, all test accounts;
    - BrightPath Updates: 1 Active, the Oct 27 test account.

    The review deleted nothing. Since the Nov 16 restore, BrightPath Updates has **2 Active**
    owner test accounts, both kept until final testing.
- **MailerLite setup (owner, recorded Oct 27, 2026):**
  - the sending domain `brightpathwebstudio.org` is authenticated;
  - the company details use the official mailing address **PO Box 186, Edneyville, NC 28727**
    (email footers only; the website still shows no street address);
  - the welcome email is designed and tested (website button and footer checked); it was
    redesigned and re-verified on Nov 27, 2026 (see "Resume Here");
  - the **"Simple welcome email"** automation is **active** on joining BrightPath Updates.
- **Launch (done):** the live signup → confirm → welcome test passed after activation
  (owner-reported), and launch verification passed on Nov 26 and Nov 27. The welcome email was
  re-verified on Nov 27. Still open: the confirmation email checks, DMARC, a live unsubscribe
  test, and the TEST environment, which is kept by owner decision. See
  "Outstanding maintenance" in "Resume Here". The welcome email can't be tested on a preview,
  because previews use the TEST group.
- **Verified end to end on Deploy Preview #23** (TEST group, Deploy-Preview-only variables).
  - Oct 21: a new address with a first name → confirmation email → Active, name saved; a
    known address was left untouched.
  - Second round, recorded Oct 22, all passed:
    - a new address with no first name;
    - Active, Unconfirmed and Unsubscribed addresses resubmitted (no new email, status
      unchanged);
    - Delete → re-subscribe (a new confirmation email).
  - MailerLite records subscription date, signup IP, opt-in IP and opt-in date. Results and
    the remaining unverified checks are in `NEWSLETTER-SETUP.md`.
- **Privacy Policy** (Section 3 `#newsletter`, live version `LAST_UPDATED` Oct 22, 2026):
  - "approximately once a month";
  - consent records;
  - double opt-in for new addresses only, followed by a welcome email after
    confirming (added on `docs/newsletter-launch-status`; `LAST_UPDATED` must be set to its
    publication date);
  - open tracking;
  - retention, including a **manual monthly Delete** of signups unconfirmed for over 30 days.
    **Forget** is only for individual erasure requests. The procedure is in
    `NEWSLETTER-SETUP.md`, "Monthly maintenance".
- **Deploy-preview function logs aren't visible** in Netlify's dashboard; check outcomes in
  MailerLite. The function logs nothing on a successful creation.
- **Styling** reuses existing values only: `.studio-cta--primary` filled as on the About hero,
  `.services-body` tints, theme gold via `--primary`, and site reds `red-400` / `red-700`.
- **Artwork band (approved Oct 22, 2026)** — `.newsletter-band*` in globals.css, real layers
  (`__art`, `__veil`, `__inner`) in `Footer.tsx`, rendered only when the newsletter flag is on.
  Treat it as approved; don't re-tune it without a specific reason.
  - **Below 1440px** (both themes): the homepage Services artwork at half size, masked to its
    lighthouse emblem, centred above the heading.
  - **1440px and up, light**: its **own** image, `--newsletter-art-light` → Cloudinary
    `brightpath/background-images/Optimized_Golden_Lighthouse_on_Topographic_Coast_imar8l`
    (re-exported by the owner on Nov 29, 2026: now 1920×1080, warm champagne ground
    `#FFF6E7`, was 1942×810; same public ID, so it went live without a deploy; the
    lighthouse still stays whole at 1440 and 1920px; the bare public ID 404s, the folder is
    required). Full width
    (`100% auto`), anchored `left 42%` so the lighthouse stays whole, standard light grade
    `saturate(1.18)` (`1.6` turned the glow lemon-yellow). Never point it at the Services art.
  - **1440px and up, dark**: the Services dark artwork, top-anchored. The veil feathers the top
    edge to `#0A0F18` and the bottom to **`#0B1220`**, the footer gradient's own colour at
    that boundary. Feathering to `#0A0F18` left a visible step.
  - The dark input fill is the opaque `#141921`, so the artwork can't show through it.
  - `.site-footer:has(> .newsletter-band)::before` keeps the footer hairline above the artwork.
    Browsers without `:has()` (Firefox < 121) draw the artwork over it; cosmetic only.
  - **Known and accepted**: at 2560px the light image is stretched ~1.32× (the source is
    1942px wide) and its ring is trimmed into the feathers; below 1440px the emblem mask reads
    as a soft disc.
- **Footer link focus**: `.site-footer a:focus-visible` gives every footer link the theme-gold
  ring (2px, +2px offset) in place of the browser's blue: 4.8:1 on the light ground, 12.3:1 on
  the dark one.
- **Visual QA (Oct 22, 2026)**, measured on rendered pixels in Chrome at 375 / 768 / 1280 /
  1440 / 1920 / 2560, both themes, on `localhost:8888` with the flag on:
  - no horizontal overflow at any width;
  - all text passes. Lowest: light Privacy Policy link 4.58:1, light gold heading word 4.8:1
    (large text), light input border 3.45:1;
  - keyboard order is First name → Email → button → Privacy link, each with a visible ring;
  - the empty-email error is `role="alert"`, sets `aria-invalid`, and focus moves to the field;
  - the art and veil layers are `aria-hidden`.

### Shared origin validator — `netlify/lib/allowed-origin.js`

- **Allowed:**
  - the production origins and Netlify's runtime `URL`;
  - **this site's** Netlify deploys: `https://<SITE_NAME>.netlify.app` and
    `https://<prefix>--<SITE_NAME>.netlify.app`;
  - `http://localhost|127.0.0.1:<port>`, only when `NETLIFY_DEV=true`.
- **Refused:** look-alikes, other sites' previews, extra ports, paths, credentials and the
  `null` origin.
- **Why `SITE_NAME`.** Functions only get `URL`, `SITE_NAME` and `SITE_ID` at runtime;
  `DEPLOY_PRIME_URL` and `DEPLOY_URL` are build-time only.
- **Requests with no Origin header are allowed.** Non-browser clients can omit or forge it,
  so the check only stops other websites using a visitor's browser.

### Environment variables (names only — values live in Netlify or a gitignored `.env`)

| Variable | Local dev (`.env`) | Deploy preview | Production | Notes |
|---|---|---|---|---|
| `CONTACT_SCRIPT_URL` | TEST deployment `/exec` | TEST deployment | new **production v2** deployment | Functions scope; must be a `script.google.com/macros/s/…/exec` URL (localhost allowed only under `netlify dev`) |
| `CONTACT_SHARED_SECRET` | TEST secret | TEST secret | production secret (different) | Mark secret; must equal that script's `SHARED_SECRET` |
| `NEWSLETTER_ENABLED` | unset / `false` | `true` (TEST group; kept, Nov 27) | **`true`** since Nov 26, 2026 | Read by the function; still needs a **redeploy** to change |
| `MAILERLITE_API_KEY` | unset | TEST token | production token | Mark secret; full account access |
| `MAILERLITE_GROUP_ID` | unset | TEST group (`…8041`) | BrightPath Updates (`…5756`) | Never swap these |
| `VITE_NEWSLETTER_ENABLED` | optional for review | `true` (kept, Nov 27) | **`true`** since Nov 26, 2026 | **Build time**; needs a rebuild |
| `WORDPRESS_API_URL`, `WORDPRESS_APP_PASSWORD` | from the linked site | existing | existing | Unchanged |

- **Placeholders** are in `.env.example`.
- **Any variable change needs a new deploy**, functions included (`CONTACT_*`,
  `MAILERLITE_*`, `NEWSLETTER_ENABLED`). Each Netlify deploy keeps the values it was built
  with. Republishing an older deploy restores *its* values instantly.
- **Never** prefix a credential with `VITE_`: those values are compiled into public
  JavaScript.
- **Set preview values for the `deploy-preview` context only**, so production can never pick
  up TEST values.
- **The repo is public.** Before any commit, scan for the TEST secret and deployment ID.

### Abuse-protection limits (read before public activation)

- **Rate limits are per function instance and in memory**: contact 8 and newsletter 5
  requests per IP per 10 minutes. Netlify runs and recycles several instances, so this is
  best-effort only.
- **What actually protects each endpoint:**
  - contact: the shared secret, validation, the honeypot, and Apps Script deduplication;
  - newsletter: double opt-in, plus validation and the honeypot.
- **Remaining risk.** A scripted client can still post junk to the Sheet, or trigger
  MailerLite confirmation emails to addresses it doesn't own. That could hurt sender
  reputation.
- **Stronger protection** (Netlify rate-limiting rules, or a challenge such as Cloudflare
  Turnstile) was deferred by the owner until after launch. The newsletter went live on Nov 26,
  2026 without it. It's still open as its own decision ("Outstanding maintenance", item 5).

### Content and legal pages (on the feature branch)

- **Official contact details** live in `src/config/contact.ts` (`BUSINESS`): BrightPath Web
  Studio, LLC, contact@brightpathwebstudio.org, (828) 388-5743, "North Carolina, United
  States". There's deliberately no street address. Confirmed by the owner on Oct 19, 2026.
- **The Privacy Policy and Terms** share `src/components/legal/`, on the cream / near-black
  grounds. This replaced the `bg-stone` grey slab, which put white text on `#9CA5AF` in dark
  mode.
- **Terms decisions confirmed by the owner:**
  - 18+ applies only to entering a service agreement;
  - the Henderson County, NC venue is kept;
  - the written agreement or quote governs pricing.
- **The Privacy Policy discloses:**
  - the contact form (Google Workspace) and the newsletter (MailerLite);
  - U.S.-only Analytics, including the time-zone check and its limits;
  - the Cloudflare `__cf_bm` security cookie on Services page images from the WordPress CMS;
  - the service providers.
- **Bump `LAST_UPDATED`** on both legal pages to the real release date.
- **Contact page refinements** (approved): balanced card spacing; the email field uses the
  input text colour instead of the gold gradient class; new "Why Choose BrightPath?" copy;
  response time "one business day" everywhere.

## Recent Session Work (October 5, 2026) — approved, merged to `main` and deployed

Branch `feature/about-page-refresh` (from `main` at `4d9d80f`); commits `6f54b89` (refresh,
metadata, prerender and hero accessibility) and `0f8dae7` (About section backgrounds).
`main` was fast-forwarded to `0f8dae7` and deployed to production (Netlify deploy
`6ac3f2688449550007a9a062`). Post-deploy production verification passed: new content live,
timeline backgrounds fixed from `md` up and scrolling below, Selected Work/Skills solid,
hero buttons correct, all About links working, one `<h1>` per page, no layout regressions
at 390/768/1440. Follow-up `6a43b8a` on `main` fixed the `fetchPriority` warning below;
its first Netlify deploy failed on an intermittent prerender check (see below), and a
retry of the same commit with no changes published as deploy
`6ac3fb855f4d1bf95bb3567a`. Full decisions: `about-page-refresh.md` in the steward memory.

- **Positioning.** About now presents Tisha as **"Founder & Frontend Engineer, BrightPath
  Web Studio"** while keeping Phase 5's business-first voice. Two readers: a prospective
  client and a technical hiring manager. No recruiter / "open to work" language.
- **Structure:** Hero → My Journey (4 cards, lighthouse story kept verbatim) → Selected Work
  (AweStruck + Dale Tiffany only, no metrics — those stay on the case studies) → Why Work
  With Me → Skills (4 groups) → closing "Let's Talk" + quiet GitHub/LinkedIn row.
- **Skills rule:** only what shipped work or the existing list supports. Divi removed; no
  testing tools (no test runner exists in the repo); Figma kept by request.
- **Résumé link is intentionally off.** `RESUME_URL = null` in AboutPage.tsx. The current
  `public/assets/Tisha-DiFresco-Resume.pdf` is outdated ("WordPress Developer", Divi). Don't
  link or edit it; replace it with the new React/TypeScript résumé, then set `RESUME_URL`.
- **Hero contrast.** `.about-hero__scrim` (localized gradient, per-breakpoint stops) plus
  `.about-hero__cta` (filled theme-gold primary, midnight-backed secondary) in globals.css.
  Measured on rendered pixels, both themes, 390/768/1024/1440, grayscale and colour states:
  ≥95% of backdrop pixels behind each text element pass 4.5:1 (3:1 for the 30–60px name and
  the 24px role line). Before: eyebrow ~1.1:1, name 1.2–1.5:1 on phones/tablets. Lighter
  stops failed (name 2.76:1 on phones) — retune only by measurement. The old
  `hover:bg-yellow-400` second yellow is gone.
- **Hidden-hero `<h1>` fix** across all non-home HTML including `app.html` — see the
  Static Prerendering rule above. `ClarityHero.tsx` is now load-bearing.
- **Metadata.** Homepage + `index.html` defaults: "BrightPath Web Studio — Websites Built
  Around Your Business", business-first description, keywords and ProfessionalService
  schema without "WordPress developer"/Divi. About: "About Tisha Di Fresco", Person JSON-LD
  with `jobTitle`, degree credential, awards and GitHub/LinkedIn `sameAs`.
- **Left alone on purpose:** the legacy yellow→orange gradient section headings (site-wide
  design-system question).
- **About page backgrounds (approved after visual review).** My Journey, Why Work With Me
  and "Have a Project in Mind?" all use the *same* treatment, copied from My Journey:
  `--timeline-bg-dark` / `--timeline-bg-light` as an inline `backgroundImage`, classes
  `bg-cover bg-center md:bg-fixed`, an `absolute inset-0 bg-midnight/60 z-10` overlay
  element, and content at `relative z-20`. Selected Work and Skills & Expertise stay plain
  deep navy (`#1A2238`; `bg-gray-100` in light), giving the approved rhythm
  artwork → plain → artwork → plain → artwork. Section edges are deliberately hard (no
  feathers or veils). Light-mode text on the two new artwork sections uses `.services-body`
  (6.0–6.4:1 measured); dark-mode text is 16–19:1. The closing CTA keeps `py-24 md:py-28`.
  - **Rejected along the way, don't re-propose for these sections:** the flat
    `#273442` / `bg-gray-200` slab (read as the old grey system); the Services closing-CTA
    treatment `.services-cta*` (its edge mask left only ~20% of the section showing
    artwork); and the homepage `.home-services` / `.home-reviews` treatments (approved on
    the homepage, but not the look wanted here).
  - **`bg-midnight/60` is a no-op — and the approved look depends on that.** No `midnight`
    colour exists in `tailwind.config.js`, so the class generates no CSS and the overlay
    computes to `rgba(0,0,0,0)`. All three sections therefore show their artwork unveiled.
    Defining `midnight` (or "fixing" the class) would darken all three sections at once
    and change the approved appearance — treat it as a design change, not a bug fix.
  - Measuring note: `md:bg-fixed` backgrounds render wrongly in full-page screenshots.
    Sample contrast from viewport screenshots with the element scrolled into view.
- **`fetchPriority` console warning — found after deploy, fixed.** React 18.3 doesn't know
  the camelCase `fetchPriority` prop and logs "React does not recognize the
  `fetchPriority` prop". It already fired on `/services` (`ServicesPage.tsx` hero image)
  before this work; the new `ClarityHero` fallback exposed it on About → Home as well.
  Fix in both files: `{...{ fetchpriority: 'high' }}` — the lowercase attribute passes
  through to the DOM unchanged (same `fetchpriority="high"` as `STATIC_HERO_HTML`), and the
  spread sidesteps React 18's TypeScript types, which only declare the camelCase name.
  Verified on a `NODE_ENV=development` build (the build Netlify ships): no warning on
  direct Home/About/Services, About → Home, Home → Services or About → Services; images
  still load with `fetchpriority="high"`. Verified again in production after deploy
  `6ac3fb855f4d1bf95bb3567a`: zero "does not recognize" warnings on direct Home, About,
  Services and Privacy Policy, About → Home, Home → Services, About → Services and
  Privacy → Home. `SocialMediaCard.tsx` still uses the camelCase prop — deliberately out
  of that fix's scope.
- **Intermittent prerender failure on `/privacy-policy` (Oct 5, 2026) — unexplained.**
  The first Netlify deploy of `6a43b8a` failed with `[verify-prerender] … /privacy-policy:
  contains the hidden homepage hero (and its <h1>)`, even though vite-plugin-prerender
  reported "All routes rendered successfully!". `/privacy-policy` is correctly listed in
  `PRERENDER_ROUTES` and routed in `main.tsx`; the same commit prerendered cleanly locally
  (both normal and `NODE_ENV=development` builds); the identical config deployed fine at
  `0f8dae7`. No code or config was changed — a retry of the exact same commit succeeded
  (deploy `6ac3fb855f4d1bf95bb3567a`). Treat it as intermittent, **not** a missing route or
  config error. The guard did its job: it blocked un-prerendered/hero-carrying HTML from
  shipping. If it recurs, retry first and capture the full build log; never respond by
  removing the check, dropping routes, or using `SKIP_PRERENDER=1`.

## Recent Session Work (September 26, 2026) — approved, merged to `main` and pushed

**Business-first copy rewrite of the homepage and Services page** (Phase 5). Copy only — no
layout, styling or component changes beyond the Services hero gaining an eyebrow and a CTA
that reuse existing classes. Commits `3dd1df7` (homepage) and `f66aa58` (Services);
`feature/services-page-redesign` was then fast-forwarded into `main` (`b9e4aa7..f66aa58`)
and pushed, which triggers Netlify's production deploy. Full decisions and deferred loose
ends: `phase-5-business-first-copy-approved.md` in the steward memory.

- Primary CTA vocabulary is now **"Let's Talk" → `/contact`** on both pages.
- Homepage My Work cards and the Services page **no longer show technical metrics**
  (26→100, 62→99) — a deliberate choice; Portfolio cards and case studies keep them.
- Brand Story lost the "Illuminating Success" tagline and rule; its CTA reads "Tell Me About
  Your Business".
- Services phase cards were rewritten by the user **in WordPress/ACF** and must stay
  WordPress-driven — never hard-code them.
- Deferred: response time now reads "one business day" on Services but "24 hours" on
  Contact; Reviews page still says "Start Your Project".

## Recent Session Work (August 15, 2026) — approved, committed and pushed

Branch `feature/services-page-redesign`, committed as `8bea351` (feat: refine services page
experience) and `fb8b2be` (style: refine backgrounds and theme gold system), pushed to
origin. Background visibility pass plus the gold-system consolidation. Detail lives in "Gold
System", "Background System", "Accessibility" and "Current Approved Visual State" above —
this is just the shape of the session.

- **Backgrounds made visible.** Dark grade eased, light grade introduced, feathers shortened,
  section-wide washes cut in favour of localized copy scrims. Tech Stack, Our Process and
  mobile Homepage Services each had a specific geometry bug fixed. Verified with a headless
  Chrome harness measuring artwork contribution per section × theme × viewport, plus a
  row-to-row luminance scan confirming no hard section seams.
- **Gold consolidated to one value per theme.** Reached after three rejected intermediate
  systems: hue-corrected mustard pair, navy-only light emphasis, and mixed
  mustard-text/yellow-button. Dark also lost a second yellow — `--primary` was `#F4BC1F`
  alongside `#F2C94C` and is now brand gold, verified by a pixel diff whose `maxDelta` was
  exactly 45, the distance between those two colours.
- **Accessibility fixes carried along**: homepage services lede, all `text-primary` labels on
  light grounds, and the flip-card light back face.
- **Not adopted**: metallic gradient (experiment, outside the repo), parallax (not built).

## Recent Session Work (August 11–12, 2026)

### Homepage redesign — complete and approved (`7927270`)
Hero, header/nav/CTA, full light/dark background system, footer integration and typography
emphasis. Detail in "Homepage Visual System" above. Verified per pass with a headless-Chrome
harness at 1440px and 390px in both themes, pixel-diffing approved regions to confirm nothing
locked had moved.

- Removed `public/images/hero-image.png` (1.8 MB, unreferenced) in favour of the WebP.
- Contrast was verified against *rendered pixels*, not the stylesheet — which is how the
  primary CTA was found rendering white-on-gold at 1.59:1. Cause: `.studio-hero__cta a
  { color: inherit }` in the critical inline CSS outranks a single class, so colour rules
  for hero CTAs must be scoped one level deeper.

---

## Recent Session Work (August 8, 2026)

Branch: `test-netlify-prerender`. Verified with a headless-Chrome harness serving `dist/`
the way Netlify does, throttled to 1.6 Mbps / 150 ms.

### Static prerendering (committed)
- `3c4b4cd` — 12 routes prerendered; `data-rh` metadata dedup; `app.html` SPA fallback;
  `verifyPrerender` build gate; inline theme bootstrap. Switched to `createRoot`-always
  after confirming React 18 can't hydrate a DOM snapshot.
- `409f6c0` — Fixed the Netlify build. Root cause was Puppeteer's browser never being
  installed (postinstall hooks suppressed), not the old Puppeteer version. Upgraded
  `puppeteer` 1.20 → 25.5.0 via an `overrides` entry, removed the hardcoded macOS Chrome
  path, install the browser explicitly at build time, added a launch preflight.

### About page performance (`3a1e994`, merged via PR #21 as `c04bb8d`)
- `Mountains.jpeg` 5824×3264 / **7.0 MB → 2560×1435 / 716 KB** (mozjpeg q80). Same
  filename, so no code change. Background is `bg-cover bg-center`, so nothing depends on
  its intrinsic size.
- Portrait `my-profile.png` 349 KB → **`my-profile.webp` 44 KB** (q90, `alphaQuality: 100`;
  35% of its pixels are partially transparent, so alpha had to survive). A lossless PNG
  re-encode came out *larger*, so WebP was the only real saving.
- Removed the portrait's entrance animation — it was the LCP element and the animation
  delayed it twice (snapshot baked `opacity: 0`, then React replayed the fade).
- Added `revealFrom()` + `IS_PRERENDER` so the other 10 scroll reveals emit their settled
  state into the snapshot while visitors keep the animations.
- Fixed the CTA: `<button>` nested inside `<Link>` gave two tab stops and two screen-reader
  announcements. Inner button is now `tabIndex={-1}` + `aria-hidden`, `Link` carries the
  `aria-label`. Needed two optional passthrough props on `BrightPathGradientButton.legacy`.

**Measured on `/about`:** images 7.58 MB → **1.00 MB**; LCP 7868 ms → **4348 ms**;
invisible body text 273/350 words (78%) → **0**. Desktop and mobile screenshots
pixel-identical throughout (maxDelta 0).

### Known issues (deliberately not fixed)
- **Theme pinning**: `initializeTheme()` writes the resolved theme back to `localStorage`,
  so a first visit permanently pins it and a later OS light/dark switch never takes effect.
  Also, `setTheme()` no-ops when the value matches the store default (`'light'`) — which is
  why the inline bootstrap in `index.html` sets `documentElement.className` directly.
- **Image weight elsewhere**: `public/images` is ~116 MB, ~34 files over 1 MB, most
  unreferenced. `/case-study` still ships 10.6 MB (`main_pages1.png` alone is 5.5 MB) with
  no `loading="lazy"` on most images.
- **`/images/*` caching**: falls under the `/*` rule (`max-age=0, must-revalidate`), so
  every navigation revalidates every image. Filenames aren't content-hashed, hence the
  conservative default.
- **Social-media case studies**: `VideoCarousel.tsx` uses mount animations, so whether the
  snapshot catches them mid-fade is a timing race. Only ~10 words of decorative text; left
  alone.
- **Legacy gradient text still site-wide**: ~60 occurrences remain outside the homepage
  (ServicesPage, AboutPage, ReviewsPage, PortfolioDemoPage, SocialMediaPortfolioPage and the
  case-study components; ContactPage was converted on Nov 25, 2026). Not migrated. Many of
  them fail contrast on light surfaces (the bright gradient measures 1.2–2.8:1 there). This
  is the deferred **site-wide gradient accessibility review**; see "Surface-based gold" for
  the rule and plan. There is also a
  near-duplicate `src/components/portfolio/BrightPathGradientTitle.tsx` used by the
  portfolio/case-study components — it does *not* have the `emphasis` prop. Any site-wide
  rollout has to reconcile both files.
- **Pre-existing TypeScript error**: `src/pages/ContactPage.tsx` — TS2717, conflicting
  `gtag` declarations. Predates this work; deliberately not fixed in `7927270`.
  **Resolved on `feature/newsletter-signup`** (`bb787c1`: the Contact page sends its event
  through `utils/analytics`). Still present on `main` until that branch merges.
- **GA4 has recorded nothing since March 2026 on production** (`dataLayer.push(args)` instead
  of `arguments`, from `468f363`). It's fixed on `feature/newsletter-signup` (`a867fd6`),
  not yet on `main`. See "Contact form, Analytics and newsletter".
- **The live contact form can still show "Thank you" when Google fails.** It uses
  `mode: 'no-cors'`, so it can't read the reply. Contact form v2 (on the feature branch)
  fixes this. Until it ships, the Sheet and the `contact@` inbox are the source of truth.
- **The function rate limits are per instance (best-effort)**, and no-Origin requests are
  allowed. Stronger abuse protection was deferred past launch (newsletter live Nov 26, 2026).
  See "Abuse-protection limits" and "Outstanding maintenance", item 5.
- **Pre-existing lint**: `netlify/functions/get-case-studies.ts:178` unused `_context`
  (error) and `src/components/ui/GuidingLight.tsx:230` missing hook dependency (warning).
  Both predate this work and were left alone.
- ~~About hero name fails contrast~~ — **resolved Oct 5, 2026** with `.about-hero__scrim`
  (a localized copy scrim, not a colour change). See "Recent Session Work (October 5, 2026)".
- **Intermittent prerender verification failure** — seen once on Netlify (Oct 5, 2026,
  `/privacy-policy` snapshot carried the homepage hero); cause unknown, retry passed. See
  the Oct 5 session notes.
- **Production ships React's development build.** The Netlify site environment sets
  `NODE_ENV=development`, so `vite build` on Netlify emits development React: the
  `react-vendor` chunk is ~340 KB in production vs ~142 KB in a local build, and dev-only
  warnings (like the `fetchPriority` one) appear in the live console. Discovered Oct 5,
  2026; pre-existing (also on deploy `4d9d80f`) and **not changed** — it's a Netlify
  setting, and the variable may exist so devDependencies install. Fixing it needs its own
  decision and a check that the build still installs and prerenders.
- **`SocialMediaCard.tsx` still passes camelCase `fetchPriority`** (two `<img>`s), so the
  React warning can still appear on the portfolio/social pages. Same one-line fix as
  ClarityHero/ServicesPage if wanted.
- **`bg-midnight/60` generates no CSS** (no `midnight` colour in `tailwind.config.js`). Used
  on AboutPage's three timeline-artwork sections, where the resulting *unveiled* artwork is
  the approved appearance. Left as-is on purpose — see the Oct 5 "About page backgrounds".
- **Legacy `--services-card-*` tokens** in `globals.css` still carry the retired
  `44 91% 54%` gold, but nothing references them. Left in place rather than removed as
  unrelated cleanup.

---

## Recent Session Work (June 8, 2026)

### AweStruck Case Study Update
- Updated wording per Robin's feedback:
  - "Biblical SEL" → "Biblically-centered SEL" throughout
  - Introduced AMP wheel as "Biblically-centered SEL wheel (AMP wheel)"
  - Distinguishes AweStruck from other BSEL curriculums

### Commits
- `43d2cf4` — Update AweStruck case study wording per client feedback

---

## Previous Session Work (May 30, 2026)

### About Page Enhancements
- Fixed horizontal overflow on mobile (`overflow-x-hidden`)
- Scroll-based grayscale-to-color hero transition (desktop only via `isMobile` state)
- Mobile shows full color hero immediately
- Fixed "Di Fresco" line break with `whitespace-nowrap`
- Name color changed to gold (`text-primary`) with text shadows for visibility
- Responsive text sizes throughout (14px on mobile)
- Hidden timeline line/dot on mobile
- Added **Skills & Expertise** section (tag cloud of technologies)
- Added **Why Work With Me** section (4 value cards: Vision-Driven, Clear Communication, True Collaboration, Craft & Quality)

### Homepage
- Fixed hero button widths on mobile (removed `w-full`, kept `min-w-[220px]`)

### Portfolio Page
- Increased card spacing on mobile (`gap-10 md:gap-8`)

### Previous Work (May 28, 2026)
- Contact form Google Workspace integration (Apps Script + honeypot)
- Responsive theme-aware backgrounds on Contact and Portfolio pages
- iOS Safari `bg-fixed` fix across all pages
- Services page semi-transparent sections for parallax effect —
  **superseded**: the Services page now uses the `.services-atmos` artwork system
  (see "Background System"), not `bg-fixed` semi-transparent slabs
- AweStruck case study content corrections

## Commit History (Recent)

**Newer `main` history (Oct 21 – Nov 27, 2026), most recent first:**
- `b7526f6` - Merge PR #29: rollback docs after the Reviews fix `[skip netlify]` (built
  nothing; production stays on `6b09c7be…`)
- `0047d2e` - Merge PR #28: mobile Reviews link → `/reviews`, 301 `/review` → `/reviews`,
  navigation regression tests (live, deploy `6b09c7be81d23d577cc9be3c`, Nov 27, 2026)
- `42b847e` - Merge PR #27: business social links, Contact page surface-based gold, launch docs
  (deploy `6b07a2691286132cf6f47cc2` flags off, Nov 26 03:08 UTC; then the newsletter
  activation deploy `6b07a38fd4a87a8d14616ced` flags on, 03:12 UTC)
- `4974213` - Merge PR #26: known-address group logging + signup-enquiry procedure (deploy
  `6afb454209385463bd75d2d0`)
- `d594690` - Merge PR #25: welcome-email policy sentence, `LAST_UPDATED` October 27, 2026
- `ff46a89` - PR #23: newsletter launch hardening + artwork band (flags off)
- `180cec7` - PR #24: prerender hero race fix
- `aa1bec5` - contact form v2, U.S.-only Analytics, legal pages (from `feature/newsletter-signup`)

**Historical — `feature/newsletter-signup` before it merged (hashes later rewritten):**
- `b09e6c3` - feat: add MailerLite newsletter signup behind feature flags
- `bb787c1` - feat: confirm contact form submissions before showing success
- `a867fd6` - fix: restore Google Analytics with U.S.-only privacy safeguards
- `e81ffb5` - content: unify contact details and rewrite Privacy Policy and Terms

**On `main`:**
- `20b331a` - fix: prevent the contact form submitting before the app loads (current
  `main`; production deploy `6ad7916293e90352aa2b531e`, Oct 20, 2026)
- `ffd41b6` - fix: stop browser autofill from triggering the contact form honeypot
  (production deploy `6ad6dfec3fd8b421609a530c`, Oct 20, 2026)
- `4fbfb88` - docs: record 6a43b8a deploy retry and intermittent prerender failure
  (production deploy `6ac3fcb1c6dc0d00087d9f74`, Oct 5, 2026)
- `6a43b8a` - fix: pass fetchpriority as a lowercase attribute (first deploy failed
  intermittently on verify-prerender; retry of the same commit succeeded)
- `0f8dae7` - style: unify About section backgrounds on the timeline artwork
- `6f54b89` - feat: refresh About page and frontend positioning (+ metadata, hidden-hero
  `<h1>` fix, hero accessibility)
- `f66aa58` - feat: update services page copy for business-first positioning
- `3dd1df7` - feat: update homepage copy for business-first positioning
- `62154f5` / `d2c77e2` / `d5751a3` / `e94c235` - Phases 4 / 3 / 2 / 1 (conversion paths,
  hero + support visibility, portfolio trust evidence, evidence-integrity cleanup)
- `fb8b2be` / `8bea351` - Aug 15 backgrounds + gold system / Services page refinement
- `6834ccc` - Redesign homepage visual system. **Note:** this file cites it as `7927270`
  elsewhere; that hash was rewritten and is no longer on any branch — `6834ccc` is the one
  on `main`.
- `c04bb8d` - Merge PR #21 (test-netlify-prerender)
- `3a1e994` - Optimize About page and improve prerender visibility
- `409f6c0` - Fix prerendering for Netlify builds
- `3c4b4cd` - Add static prerendering for key routes
- `5757b6b` - Improve structured data and AI discoverability
- `4a539aa` - Add more spacing between portfolio cards on mobile
- `7bdde08` - Add Skills & Values sections to About page
- `3d9c66a` - Add text shadows to About hero section
- `edc5ad2` - Fix About hero showing grayscale on mobile initial load
- `c74814a` - Fix homepage hero buttons width on mobile
- `2d5e428` - About page mobile fixes + scroll grayscale effect
