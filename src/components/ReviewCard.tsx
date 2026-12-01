'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Review } from '@/types';
import { useAppStore } from '@/store/appStore';
import BrightPathGradientTitle from './BrightPathGradientTitle';

// Row-aligned layout, applied from md only where subgrid is supported (Chrome/Edge 117+, Safari 16+,
// Firefox 71+). Written out in full so Tailwind generates every class.
const SUBGRID_CARD =
  'md:supports-[grid-template-rows:subgrid]:grid md:supports-[grid-template-rows:subgrid]:grid-rows-subgrid md:supports-[grid-template-rows:subgrid]:row-span-6 ' +
  'md:supports-[grid-template-rows:subgrid]:gap-y-0 md:supports-[grid-template-rows:subgrid]:items-start md:supports-[grid-template-rows:subgrid]:justify-items-center';

interface ReviewCardProps {
  review: Review;
  showFullQuote?: boolean;
  showReadMoreLink?: boolean;
  /**
   * Homepage only: from md the card becomes a CSS subgrid spanning six rows of its parent grid
   * (photo, stars, text, "Read more", name, byline), so every row lines up across the cards in a
   * row. The parent must be a grid with `md:gap-y-0`. Below md, and in browsers without subgrid
   * (gated with @supports), the card is the usual flex column, exactly as before.
   */
  alignRows?: boolean;
}

const ReviewCard = ({ review, showFullQuote = false, showReadMoreLink = false, alignRows = false }: ReviewCardProps) => {
  const { theme } = useAppStore();

  const cardClasses =
    theme === 'dark'
      ? 'bg-[#1A2238] text-white border border-primary/30 shadow-glow-primary'
      : 'bg-gray-50 text-secondary-foreground border border-primary/30 shadow-md';

  // Text arrives as plain text from reviewData (tags removed, entities decoded); React escapes it.
  const excerpt = review.excerpt || '';
  const quote = review.quote || '';
  const paragraphs = showFullQuote
    ? (review.paragraphs?.length ? review.paragraphs : [quote || excerpt].filter(Boolean))
    : [excerpt || quote].filter(Boolean);
  const shouldShowReadMore = showReadMoreLink && !showFullQuote && Boolean(quote);
  const rating = typeof review.rating === 'number' && review.rating > 0 ? review.rating : null;

  // In row-aligned mode every row is always rendered (an empty placeholder when absent), so each
  // card fills the same six subgrid rows.
  const placeholder = (key: string) =>
    alignRows ? <div key={key} aria-hidden="true" className="hidden md:supports-[grid-template-rows:subgrid]:block" /> : null;
  const layoutClasses = alignRows
    ? `flex flex-col items-center text-center ${SUBGRID_CARD}`
    : 'flex flex-col items-center text-center';

  return (
    <motion.div
      className={`p-8 rounded-lg ${layoutClasses} ${cardClasses}`}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {review.photoUrl ? (
        <img
          src={review.photoUrl}
          alt={review.author || 'Client'}
          className="w-20 h-20 object-cover mb-4 rounded-lg shadow-md"
        />
      ) : placeholder('photo')}

      {/* Stars only for a rated review; an unrated review shows none (no invented rating). */}
      {rating !== null ? (
        <div className="flex items-center space-x-2 mb-4" role="img" aria-label={`Rated ${rating} out of 5`}>
          {Array.from({ length: 5 }, (_, i) => (
            <Star
              key={i}
              aria-hidden="true"
              className={`w-5 h-5 ${i < rating ? 'text-primary' : 'text-muted-foreground'}`}
              fill="currentColor"
            />
          ))}
        </div>
      ) : (
        // Unrated: no stars. From md the cards sit side by side, so keep the row's height to line
        // the quotes up with rated neighbours. Nothing is drawn and nothing is announced.
        <div aria-hidden="true" className="hidden md:block h-5 mb-4" />
      )}

      {/* Excerpt on the homepage, every paragraph with showFullQuote. The text block grows, so
          "Read more" and the name sit at the bottom of the card. */}
      {paragraphs.length > 0 ? (
        <div className={`flex-grow ${shouldShowReadMore ? '' : 'mb-4'}`}>
          <div className="space-y-4">
            {paragraphs.map((paragraph, i) => (
              <p key={i} className="text-lg font-lato italic leading-relaxed text-muted-foreground">
                {i === 0 ? '“' : null}
                {paragraph}
                {i === paragraphs.length - 1 ? '”' : null}
              </p>
            ))}
          </div>
        </div>
      ) : placeholder('text')}

      {shouldShowReadMore ? (
        <div className="mb-4">
          <Link
            to="/reviews"
            aria-label={`Read more from ${review.author}'s review`}
            className="inline-block mt-3 text-sm font-semibold text-primary hover:underline"
          >
            Read more
          </Link>
        </div>
      ) : placeholder('read-more')}

      {/* h3 under the section's h2. Light mode uses the approved deep gold gradient: the
          bright gradient measured about 1.84:1 on the gray-50 card. Dark keeps the original.
          mt-auto keeps the name at the bottom of a flex card; in the subgrid the row does that, and
          the names stay top-aligned so a wrapped name or byline can't shift its neighbours. */}
      <BrightPathGradientTitle
        as="h3"
        className={`font-poppins font-bold text-lg mt-auto ${alignRows ? 'md:supports-[grid-template-rows:subgrid]:mt-0' : ''}`}
        emphasis={theme === 'light' ? 'deep-gradient' : 'gradient'}
      >
        {review.author}
      </BrightPathGradientTitle>

      {/* Byline: wraps freely; in a subgrid the tallest byline sets the row for every card. */}
      <p className="text-sm text-muted-foreground">
        {(review.role || review.company)
          ? [review.role, review.company].filter(Boolean).join(' • ')
          : 'Client Review'}
      </p>
    </motion.div>
  );
};

export default ReviewCard;
