// Review data rules (CLAUDE.md items 32–33): paragraphs, entities, ratings, featured selection,
// optional heading and order, homepage selection, and backward compatibility with the reviews
// WordPress returns today.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  decodeEntities, toParagraphs, toPlainText, parseRating, parseFeatured, parseOrder,
  normalizeReview, sortReviews, splitFeaturedReviews, selectHomepageReviews, getFeaturedLabel,
} from '../src/services/reviewData.ts';

// The two live posts as /api/reviews returns them today (Nov 30, 2026), trimmed text.
const BRIDGET = {
  id: 139,
  acf: {
    reviewer_name: 'Bridget Phifer', reviewer_role: 'Founder & CEO, Living Better Life',
    reviewer_company: 'Living Better Life', project_context: 'Living Better Life', rating: '5',
    featured: true, review_excerpt: 'Tish brings thoughtful storytelling.',
    review_text: 'Working with Tish has been a wonderful experience. She’s consistent, organized.',
    client_headshot: 'https://cms.brightpathwebstudio.org/wp-content/uploads/2026/03/Bridget.jpeg',
    review_date: '08/03/2026',
  },
};
const MARLENE = {
  id: 122,
  acf: {
    reviewer_name: 'Marlene Fenton', review_text: 'Tish did an outstanding job.  She was easy to work with.  With sincere thanks,   Marlene Fenton',
    client_headshot: 'https://cms.brightpathwebstudio.org/wp-content/uploads/2026/01/carousel1-1.jpg',
    rating: '5', review_date: '16/01/2026', reviewer_role: 'Owner', reviewer_company: 'Angel City Massage',
    review_excerpt: 'Tish did an outstanding job building my new website.', featured: false,
    project_context: 'Angel City Massage',
  },
};
const live = () => [BRIDGET, MARLENE].map(normalizeReview);
const ids = (reviews) => reviews.map((r) => r.id);

// ---- text ------------------------------------------------------------------------------------

test('plain text with blank lines keeps every paragraph', () => {
  assert.deepEqual(toParagraphs('First line.\n\nSecond line.\r\n\r\nThird — with a dash.'), [
    'First line.', 'Second line.', 'Third — with a dash.',
  ]);
});

test('single line breaks, <br> and <p> blocks are all paragraph boundaries', () => {
  assert.deepEqual(toParagraphs('One.\nTwo.'), ['One.', 'Two.']);
  assert.deepEqual(toParagraphs('One.<br />Two.<br>Three.'), ['One.', 'Two.', 'Three.']);
  assert.deepEqual(toParagraphs('<p>One &amp; done.</p>\n<p>Two.</p><p></p>'), ['One & done.', 'Two.']);
});

test('whitespace inside a paragraph collapses as before (Marlene stays one paragraph)', () => {
  assert.deepEqual(toParagraphs(MARLENE.acf.review_text), [
    'Tish did an outstanding job. She was easy to work with. With sincere thanks, Marlene Fenton',
  ]);
});

test('entities are decoded once, after tags are removed, so encoded markup stays text', () => {
  assert.equal(decodeEntities('Bridget&#8217;s &ldquo;review&rdquo; &#x2014; &hellip;'), 'Bridget’s “review” — …');
  assert.equal(decodeEntities('&amp;lt;b&amp;gt;'), '&lt;b&gt;');
  assert.equal(decodeEntities('&unknown; &#0; &#xD800;'), '&unknown; &#0; &#xD800;');
  assert.deepEqual(toParagraphs('&lt;script&gt;alert(1)&lt;/script&gt;'), ['<script>alert(1)</script>']);
});

test('real tags and scripts never survive as markup', () => {
  assert.deepEqual(toParagraphs('<script>alert(1)</script><p>Safe <strong>text</strong><img src=x onerror=alert(1)></p>'), ['Safe text']);
  assert.deepEqual(toParagraphs('<style>p{}</style>Hi'), ['Hi']);
});

test('empty and non-string text give no paragraphs', () => {
  for (const v of ['', '   ', null, undefined, 5, {}]) assert.deepEqual(toParagraphs(v), []);
  assert.equal(toPlainText('<p>A</p><p>B</p>'), 'A B');
});

test("Robin's case-study testimonial keeps its 11 paragraphs exactly", () => {
  const src = readFileSync(new URL('../src/data/caseStudies/awestruckIntelligence.ts', import.meta.url), 'utf8');
  const quote = src.match(/testimonial: \{[\s\S]*?quote: `([\s\S]*?)`,/)[1];
  const expected = quote.split(/\n\s*\n/).map((p) => p.trim());
  const paragraphs = toParagraphs(quote);
  assert.equal(paragraphs.length, 11);
  assert.deepEqual(paragraphs, expected);
  assert.equal(paragraphs[0].slice(0, 40), 'In a world full of DIY website platforms');
  assert.equal(paragraphs[10], 'She is truly exceptional.');
  assert.ok(paragraphs.includes('Tisha is not just a designer or developer. She is a creative partner who brings clarity, excellence, and heart to the entire process.'));
  assert.match(src, /quoteTitle: 'Why Hire Tisha in the Age of DIY Website Builders and AI\?'/);
});

test("Robin's published review (post 157) renders as approved", () => {
  // As /api/reviews returns it since Nov 30, 2026 (verified identical to WordPress); the text is
  // the case-study source with blank lines, as entered in the Textarea.
  const src = readFileSync(new URL('../src/data/caseStudies/awestruckIntelligence.ts', import.meta.url), 'utf8');
  const source = src.match(/testimonial: \{[\s\S]*?quote: `([\s\S]*?)`,/)[1].split(/\n\s*\n/).map((p) => p.trim());
  const excerpt = 'Tisha is not just a designer or developer. She is a creative partner who brings clarity, excellence, and heart to the entire process.';
  const robin = normalizeReview({
    id: 157,
    acf: {
      reviewer_name: 'Robin Walsh', reviewer_role: 'Founder', reviewer_company: 'AweStruck Intelligence',
      project_context: 'AweStruck Intelligence', rating: '5', featured: true, review_excerpt: excerpt,
      review_text: source.join('\r\n\r\n'), review_date: '11/06/2026', display_order: '3',
      review_heading: 'Why Hire Tisha in the Age of DIY Website Builders and AI?',
      client_headshot: 'https://cms.brightpathwebstudio.org/wp-content/uploads/2026/11/robin-profile.png',
    },
  });
  assert.deepEqual(robin.paragraphs, source);
  assert.equal(robin.paragraphs.length, 11);
  assert.equal(robin.excerpt, excerpt);
  assert.equal(robin.heading, 'Why Hire Tisha in the Age of DIY Website Builders and AI?');
  assert.equal(robin.rating, 5);
  assert.equal(robin.order, 3);
  assert.equal(getFeaturedLabel(robin), 'Featured Endorsement • AweStruck Intelligence');

  const bridget = normalizeReview({ ...BRIDGET, acf: { ...BRIDGET.acf, reviewer_role: 'Founder & CEO', display_order: '1' } });
  const marlene = normalizeReview({ ...MARLENE, acf: { ...MARLENE.acf, featured: true, display_order: '2' } });
  // WordPress returns newest first; display order puts Robin third everywhere.
  const all = [robin, bridget, marlene];
  assert.deepEqual(ids(selectHomepageReviews(all)), [139, 122, 157]);
  const { featuredReviews, remainingReviews } = splitFeaturedReviews(all);
  assert.deepEqual(ids(featuredReviews), [139, 122, 157]);
  assert.deepEqual(remainingReviews, []);
});

test('the temporary review preview fixture is gone: reviews come only from WordPress', () => {
  const service = readFileSync(new URL('../src/services/reviews.service.ts', import.meta.url), 'utf8');
  assert.doesNotMatch(service, /reviewPreview|reviews-preview|applyReviewPreview/);
  assert.throws(() => readFileSync(new URL('../src/services/reviewPreviewFixture.ts', import.meta.url)), { code: 'ENOENT' });
});

// ---- fields ----------------------------------------------------------------------------------

test('ratings: 1–5 when given, null for unrated reviews (no invented stars)', () => {
  assert.equal(parseRating('5'), 5);
  assert.equal(parseRating(4), 4);
  assert.equal(parseRating('7'), 5);
  for (const v of ['', null, undefined, 0, '0', 'abc', false]) assert.equal(parseRating(v), null, String(v));
});

test('featured flag accepts every ACF true/false shape', () => {
  for (const v of [true, 1, '1', 'true', 'yes']) assert.equal(parseFeatured(v), true, String(v));
  for (const v of [false, 0, '0', '', null, undefined, 'no']) assert.equal(parseFeatured(v), false, String(v));
});

test('display order is optional', () => {
  assert.equal(parseOrder('2'), 2);
  assert.equal(parseOrder(3), 3);
  for (const v of ['', null, undefined, 'x']) assert.equal(parseOrder(v), null);
});

test('today’s live posts normalise exactly as before, plus the new optional fields', () => {
  const [b, m] = live();
  assert.equal(b.author, 'Bridget Phifer');
  assert.equal(b.rating, 5);
  assert.equal(b.excerpt, 'Tish brings thoughtful storytelling.');
  assert.equal(b.quote, BRIDGET.acf.review_text);
  assert.deepEqual(b.paragraphs, [BRIDGET.acf.review_text]);
  assert.equal(b.heading, '');
  assert.equal(b.order, null);
  assert.equal(b.featured, true);
  assert.equal(m.featured, false);
  assert.equal(m.photoUrl, MARLENE.acf.client_headshot);
  assert.equal(getFeaturedLabel(b), 'Featured Endorsement • Living Better Life');
  assert.equal(getFeaturedLabel(m), 'Featured Endorsement • Angel City Massage');
});

test('optional heading is read and cleaned; missing excerpt falls back to the text', () => {
  const r = normalizeReview({ id: 1, acf: { reviewer_name: 'A', review_heading: 'Why &amp; how?', review_text: 'x '.repeat(200) } });
  assert.equal(r.heading, 'Why & how?');
  assert.ok(r.excerpt.endsWith('…') && r.excerpt.length <= 181);
  assert.equal(normalizeReview({ id: 2, acf: {} }).author, '');
  assert.equal(normalizeReview({ id: 3, acf: { client_headshot: false } }).photoUrl, '');
  assert.equal(normalizeReview({ id: 4, acf: { client_headshot: { url: 'u.jpg' } } }).photoUrl, 'u.jpg');
});

// ---- selection -------------------------------------------------------------------------------

const review = (id, extra = {}) => ({ id, author: `R${id}`, quote: '', rating: 5, featured: false, order: null, ...extra });

test('ordering: ordered reviews first (lowest first), then the rest in WordPress order', () => {
  assert.deepEqual(ids(sortReviews([review(1), review(2), review(3)])), [1, 2, 3]);
  assert.deepEqual(ids(sortReviews([review(1), review(2, { order: 2 }), review(3, { order: 1 }), review(4)])), [3, 2, 1, 4]);
  assert.deepEqual(ids(sortReviews([review(1, { order: 1 }), review(2, { order: 1 })])), [1, 2]);
});

test('featured: the WordPress flags decide, in display order', () => {
  const { featuredReviews, remainingReviews } = splitFeaturedReviews([
    review(9, { featured: true, order: 3 }), review(1, { featured: true, order: 1 }), review(2, { featured: true, order: 2 }), review(5),
  ]);
  assert.deepEqual(ids(featuredReviews), [1, 2, 9]);
  assert.deepEqual(ids(remainingReviews), [5]);
});

test('featured: with no flags set anywhere, the previous name list still applies', () => {
  const posts = [
    { ...BRIDGET, acf: { ...BRIDGET.acf, featured: false } },
    MARLENE,
    { id: 5, acf: { reviewer_name: 'Someone Else', review_text: 'Hi' } },
  ].map(normalizeReview);
  const { featuredReviews, remainingReviews } = splitFeaturedReviews(posts);
  assert.deepEqual(featuredReviews.map((r) => r.author), ['Bridget Phifer', 'Marlene Fenton']);
  assert.deepEqual(ids(remainingReviews), [5]);
  // …and fills to two when a named author is missing.
  assert.equal(splitFeaturedReviews([review(1), review(2), review(3)]).featuredReviews.length, 2);
});

test('migration: once Marlene is ticked, Bridget and Marlene stay featured with or without Robin', () => {
  const marleneTicked = { ...MARLENE, acf: { ...MARLENE.acf, featured: true } };
  const before = splitFeaturedReviews([BRIDGET, marleneTicked].map(normalizeReview));
  assert.deepEqual(before.featuredReviews.map((r) => r.author), ['Bridget Phifer', 'Marlene Fenton']);

  const robin = { id: 200, acf: { reviewer_name: 'Robin Walsh', featured: true, rating: '', review_text: 'A\n\nB' } };
  const withOrder = [
    { ...robin, acf: { ...robin.acf, display_order: 3 } },
    { ...BRIDGET, acf: { ...BRIDGET.acf, display_order: 1 } },
    { ...marleneTicked, acf: { ...marleneTicked.acf, display_order: 2 } },
  ].map(normalizeReview);
  const after = splitFeaturedReviews(withOrder);
  assert.deepEqual(after.featuredReviews.map((r) => r.author), ['Bridget Phifer', 'Marlene Fenton', 'Robin Walsh']);
  assert.equal(after.featuredReviews[2].rating, null);
  assert.deepEqual(after.featuredReviews[2].paragraphs, ['A', 'B']);
  assert.deepEqual(after.remainingReviews, []);
});

test('homepage: at most three, in display order; fewer when fewer exist', () => {
  assert.deepEqual(ids(selectHomepageReviews([review(1), review(2)])), [1, 2]);
  assert.deepEqual(ids(selectHomepageReviews([review(1), review(2), review(3), review(4, { order: 1 })])), [4, 1, 2]);
});
