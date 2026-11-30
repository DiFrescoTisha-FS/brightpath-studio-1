// src/types/index.ts

/**
 * @typedef {object} WpImage - A type for the image object returned by the WordPress API.
 * The 'url' field is the most important for our frontend.
 * @property {string} url - The URL of the image.
 * @property {string} alt - The alt text of the image.
 */
export type WpImage = {
  url: string;
  alt: string;
};

/**
* @typedef {object} AcfFields - The custom fields from ACF.
* This directly matches the keys in your 'Review Details' field group.
* @property {string} reviewer_name - The name of the reviewer (ACF Field: 'reviewer_name').
* @property {string} review_text - The main review text (ACF Field: 'review_text').
* @property {WpImage} client_headshot - The client's headshot image object (ACF Field: 'client_headshot').
* @property {number} rating - The numerical rating (ACF Field: 'rating').
* @property {string} review_date - The date of the review (ACF Field: 'review_date').
*/
export type AcfFields = {
  reviewer_name?: string;
  review_text?: string;
  review_excerpt?: string;
  rating?: number | string;

  review_date?: string;

  // Sometimes ACF image returns URL string depending on settings; yours shows a URL string in Network,
  // but you also sometimes map .url. This covers both shapes safely.
  client_headshot?: WpImage | string | false | null;

  // ✅ Fields shown in your Network screenshot
  featured?: boolean | number | string;
  project_context?: string;
  reviewer_role?: string;
  reviewer_company?: string;

  // Optional (CLAUDE.md item 33). Reviews without them behave as before.
  /** Heading shown above the full testimonial on /reviews (Text field). */
  review_heading?: string | null;
  /** Lower numbers first; empty = after the ordered ones, newest first (Number field). */
  display_order?: number | string | null;
};

/**
* @typedef {object} WpContent - The raw data structure from the WordPress API for rendered content.
* @property {string} rendered - The HTML-rendered content.
*/
export type WpContent = {
  rendered: string;
};

/**
* @typedef {object} WpReviewPost - The raw data structure for a single review post from the WordPress API.
* This is what our backend will receive.
* @property {number} id - The unique ID of the review post.
* @property {WpContent} title - The title of the review post.
* @property {WpContent} content - The main content of the review.
* @property {WpContent} excerpt - The excerpt/summary of the review.
* @property {AcfFields} acf - The custom fields from ACF.
*/
export type WpReviewPost = {
  id: number;
  title?: WpContent;
  content?: WpContent;
  excerpt?: WpContent;
  acf: AcfFields;
};

// ===========================================
// NEW INTERFACES FOR UI CONSISTENCY
// ===========================================

/**
* @typedef {object} Review - The simplified data structure for our front-end components.
* This is what our UI will consume after processing the raw API response.
* @property {number} rating - The numerical star rating.
* @property {string} author - The name of the reviewer.
* @property {string} quote - The main review text.
* @property {string} excerpt - Short excerpt for card display.
* @property {string} photoUrl - The URL of the reviewer's photo.
* @property {string} reviewDate - The date of the review.
*/
export interface Review {
  id: number;
  /** 1–5, or null for a review without a rating (no stars are shown). */
  rating: number | null;
  author: string;
  /** The full review as one line (paragraphs joined with spaces). */
  quote: string;
  /** The full review, one entry per paragraph, plain text (render as text, never as HTML). */
  paragraphs?: string[];
  /** Optional testimonial heading (ACF `review_heading`). */
  heading?: string;
  /** Optional display order (ACF `display_order`); null when not set. */
  order?: number | null;
  excerpt?: string;
  photoUrl?: string;
  reviewDate?: string;

  // optional extras
  role?: string;
  company?: string;
  featured?: boolean;
  projectContext?: string;
}

/**
* @typedef {object} MyReviewsResponse - The data structure from our backend API endpoint.
* This helps us match the incoming data from the backend to our internal types.
* @property {number} id - The ID of the review post.
* @property {object} acf - The custom ACF fields.
* @property {string} acf.reviewer_name - The reviewer's name.
* @property {string} acf.review_text - The review text.
* @property {number} acf.star_rating - The star rating.
* @property {string} date - The date of the review post.
*/
export interface MyReviewsResponse {
id: number;
acf: {
  reviewer_name: string;
  review_text: string;
  rating: number;
  review_date?: string;
  reviewer_role?: string;
  reviewer_company?: string;
  featured?: boolean | number | string;
  project_context?: string;
  client_headshot?: {
    url: string;
    alt?: string;
  };
};
date: string;
}
