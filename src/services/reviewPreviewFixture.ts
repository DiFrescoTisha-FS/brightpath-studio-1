/**
 * Review preview fixture (CLAUDE.md item 33): shows what the site will look like once the
 * planned WordPress changes are made, without touching WordPress.
 *
 * Active only when BOTH are true:
 *   - the host is not the production site (deploy previews, localhost);
 *   - the URL has `?reviews-preview=after` (remembered for the tab, so in-app navigation keeps
 *     it; `?reviews-preview=off` clears it).
 *
 * It takes the live posts from `/api/reviews` and applies the planned edits in memory:
 * Bridget featured (order 1), Marlene featured (order 2), and Robin Walsh added as a featured,
 * five-star review (order 3; Robin confirmed the rating, Nov 30, 2026), built from the case-study
 * testimonial so the text is exactly the approved source. Nothing is written anywhere.
 */
import type { WpReviewPost } from '@/types';
import { awestruckIntelligenceCaseStudy } from '@/data/caseStudies/awestruckIntelligence';

const PRODUCTION_HOSTS = ['brightpathwebstudio.org', 'www.brightpathwebstudio.org'];
const STORAGE_KEY = 'bp-reviews-preview';

export const ROBIN_HOMEPAGE_EXCERPT =
  'Tisha is not just a designer or developer. She is a creative partner who brings clarity, excellence, and heart to the entire process.';

export const isReviewPreviewActive = (): boolean => {
  if (typeof window === 'undefined') return false;
  if (PRODUCTION_HOSTS.includes(window.location.hostname)) return false;
  const param = new URLSearchParams(window.location.search).get('reviews-preview');
  try {
    if (param === 'after') window.sessionStorage.setItem(STORAGE_KEY, 'after');
    if (param === 'off') window.sessionStorage.removeItem(STORAGE_KEY);
    return param === 'after' || (param !== 'off' && window.sessionStorage.getItem(STORAGE_KEY) === 'after');
  } catch {
    return param === 'after';
  }
};

/** Robin's review exactly as the planned WordPress post would return it from the REST API. */
export const buildRobinPreviewPost = (): WpReviewPost => {
  const t = awestruckIntelligenceCaseStudy.testimonial;
  if (!t) throw new Error('AweStruck testimonial missing');
  return {
    id: 990001,
    acf: {
      reviewer_name: t.author,
      reviewer_role: t.role,
      reviewer_company: '',
      project_context: 'AweStruck Intelligence',
      rating: '5',
      featured: true,
      display_order: 3,
      review_heading: t.quoteTitle,
      review_excerpt: ROBIN_HOMEPAGE_EXCERPT,
      review_text: t.quote,
      client_headshot: t.image,
      review_date: '30/11/2026',
    },
  };
};

export const applyReviewPreview = (posts: WpReviewPost[]): WpReviewPost[] => {
  const planned: Record<string, number> = { bridget: 1, marlene: 2 };
  const edited = posts.map((post) => {
    const name = (post.acf?.reviewer_name || '').toLowerCase();
    const key = Object.keys(planned).find((k) => name.includes(k));
    return key ? { ...post, acf: { ...post.acf, featured: true, display_order: planned[key] } } : post;
  });
  return [buildRobinPreviewPost(), ...edited];
};
