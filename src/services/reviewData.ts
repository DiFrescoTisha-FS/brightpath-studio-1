/**
 * Review data rules, shared by the homepage widget and the Reviews page.
 *
 * WordPress (the `reviews` post type with ACF) is the single source of truth. This module turns
 * one REST post into the `Review` the UI renders, and holds the selection rules (order, featured,
 * homepage). It is pure — no `import.meta.env`, no DOM, and only type imports — so Node's test
 * runner imports it directly (`tests/review-data.test.js`).
 *
 * Text is never rendered as HTML. Tags are removed and entities decoded here, and the UI renders
 * each paragraph as plain text through React, which escapes it.
 */
import type { Review, WpReviewPost, WpImage } from '@/types';

// ---- text ------------------------------------------------------------------------------------

const NAMED_ENTITIES: Record<string, string> = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ',
  hellip: '…', mdash: '—', ndash: '–', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”',
  sbquo: '‚', bdquo: '„', laquo: '«', raquo: '»', bull: '•', middot: '·', copy: '©',
  reg: '®', trade: '™', eacute: 'é', egrave: 'è', aacute: 'á', iacute: 'í', oacute: 'ó',
  uacute: 'ú', ntilde: 'ñ', ccedil: 'ç', uuml: 'ü', ouml: 'ö', auml: 'ä',
};

const fromCodePoint = (code: number, original: string): string =>
  Number.isInteger(code) && code > 0 && code <= 0x10ffff && !(code >= 0xd800 && code <= 0xdfff)
    ? String.fromCodePoint(code)
    : original;

/** Decodes named and numeric HTML entities once (so `&amp;lt;` becomes the text `&lt;`). */
export const decodeEntities = (text: string): string =>
  text.replace(/&(#x[0-9a-f]+|#\d+|[a-z][a-z0-9]*);/gi, (match, body: string) => {
    if (body[0] === '#') {
      const code = body[1] === 'x' || body[1] === 'X' ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
      return fromCodePoint(code, match);
    }
    return NAMED_ENTITIES[body.toLowerCase()] ?? match;
  });

/**
 * Splits WordPress review text into paragraphs. Handles every shape the ACF field can return:
 * plain text with line breaks (Textarea, "No formatting"), `<br />` (Textarea, "Convert line
 * breaks"), and `<p>` blocks (Textarea "Automatically add paragraphs", or WYSIWYG).
 *
 * Every line break is a paragraph boundary (blank lines just repeat it), tags are removed, and
 * entities are decoded *after* tags are removed, so encoded markup stays visible text.
 * Whitespace inside a paragraph collapses to single spaces, as before.
 */
export const toParagraphs = (raw: unknown): string[] => {
  if (typeof raw !== 'string' || raw.trim() === '') return [];
  const text = raw
    .replace(/\r\n?/g, '\n')
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/?(p|div|li|ul|ol|blockquote|h[1-6])\b[^>]*>/gi, '\n')
    .replace(/<[^>]*>/g, '');
  return decodeEntities(text)
    .split('\n')
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter(Boolean);
};

/** One line of plain text (excerpts, headings, names): tags removed, entities decoded. */
export const toPlainText = (raw: unknown): string => toParagraphs(raw).join(' ');

export const makeExcerpt = (text: string, max = 180): string => {
  if (!text) return '';
  if (text.length <= max) return text;
  return text.slice(0, max).replace(/\s+\S*$/, '').trim() + '…';
};

// ---- fields ----------------------------------------------------------------------------------

/** 1–5 stars, or null when the review has no rating (empty, 0, or not a number). */
export const parseRating = (value: unknown): number | null => {
  if (value === null || value === undefined || value === '') return null;
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return null;
  return Math.min(5, Math.round(n));
};

/** ACF true/false comes back as true/false, 1/0 or "1"/"0" depending on settings. */
export const parseFeatured = (value: unknown): boolean =>
  value === true || value === 1 || (typeof value === 'string' && ['1', 'true', 'yes'].includes(value.trim().toLowerCase()));

/** Optional display order: a finite number, or null when the field is empty or missing. */
export const parseOrder = (value: unknown): number | null => {
  if (value === null || value === undefined || value === '') return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
};

const getHeadshotUrl = (headshot?: string | WpImage | false | null): string => {
  if (!headshot) return '';
  if (typeof headshot === 'string') return headshot;
  return headshot.url || '';
};

export const normalizeReview = (post: WpReviewPost): Review => {
  const acf = post.acf ?? ({} as WpReviewPost['acf']);
  const paragraphs = toParagraphs(acf.review_text);
  const quote = paragraphs.join(' ');
  const excerpt =
    toPlainText(acf.review_excerpt) || toPlainText(post.excerpt?.rendered) || makeExcerpt(quote, 180);

  return {
    id: Number(post.id),
    rating: parseRating(acf.rating),
    author: toPlainText(acf.reviewer_name),
    heading: toPlainText(acf.review_heading),
    quote,
    paragraphs,
    excerpt,
    photoUrl: getHeadshotUrl(acf.client_headshot),
    reviewDate: acf.review_date || '',
    role: toPlainText(acf.reviewer_role),
    company: toPlainText(acf.reviewer_company),
    featured: parseFeatured(acf.featured),
    order: parseOrder(acf.display_order),
    projectContext: toPlainText(acf.project_context),
  };
};

// ---- selection -------------------------------------------------------------------------------

/**
 * Reviews with a display order come first, lowest number first; reviews without one keep the
 * order WordPress returned them in (newest first) after those. With no orders set, the order is
 * exactly WordPress's, as before.
 */
export const sortReviews = (reviews: Review[]): Review[] =>
  reviews
    .map((review, index) => ({ review, index }))
    .sort((a, b) => {
      const ao = a.review.order ?? null;
      const bo = b.review.order ?? null;
      if (ao !== null && bo !== null && ao !== bo) return ao - bo;
      if (ao !== null && bo === null) return -1;
      if (ao === null && bo !== null) return 1;
      return a.index - b.index;
    })
    .map(({ review }) => review);

/**
 * Used only when no review is flagged featured in WordPress, so a site whose flags were never
 * set keeps the two endorsements it always showed. Once any review is flagged, the flags decide.
 */
export const LEGACY_FEATURED_AUTHORS = ['bridget', 'marlene'];

export const splitFeaturedReviews = (reviews: Review[]) => {
  const sorted = sortReviews(reviews);
  const flagged = sorted.filter((review) => review.featured);

  let featuredReviews: Review[];
  if (flagged.length > 0) {
    featuredReviews = flagged;
  } else {
    // Previous behaviour, unchanged: the named authors, then fill to two.
    featuredReviews = LEGACY_FEATURED_AUTHORS
      .map((name) => sorted.find((review) => review.author?.toLowerCase().includes(name)))
      .filter((review): review is Review => Boolean(review));
    if (featuredReviews.length < 2) {
      featuredReviews.push(
        ...sorted.filter((review) => !featuredReviews.includes(review)).slice(0, 2 - featuredReviews.length),
      );
    }
  }

  const featuredIds = new Set(featuredReviews.map((review) => review.id));
  const remainingReviews = sorted.filter((review) => !featuredIds.has(review.id));
  return { featuredReviews, remainingReviews };
};

/** The homepage shows the first three reviews in display order; /reviews shows them all. */
export const HOMEPAGE_REVIEW_LIMIT = 3;
export const selectHomepageReviews = (reviews: Review[], limit = HOMEPAGE_REVIEW_LIMIT): Review[] =>
  sortReviews(reviews).slice(0, limit);

export const getFeaturedLabel = (review: Review): string => {
  const context = review.projectContext || review.company;
  return context ? `Featured Endorsement • ${context}` : 'Featured Endorsement';
};
