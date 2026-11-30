'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Review } from '@/types';
import { useAppStore } from '@/store/appStore';
import BrightPathGradientTitle from './BrightPathGradientTitle';

interface ReviewCardProps {
  review: Review;
  showFullQuote?: boolean;
  showReadMoreLink?: boolean;
}

const ReviewCard = ({ review, showFullQuote = false, showReadMoreLink = false }: ReviewCardProps) => {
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

  return (
    <motion.div
      className={`p-8 rounded-lg flex flex-col items-center text-center ${cardClasses}`}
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
      ) : null}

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

      {/* Excerpt on the homepage, every paragraph with showFullQuote. */}
      {paragraphs.length > 0 ? (
        <div className="mb-4 flex-grow">
          <div className="space-y-4">
            {paragraphs.map((paragraph, i) => (
              <p key={i} className="text-lg font-lato italic leading-relaxed text-muted-foreground">
                {i === 0 ? '“' : null}
                {paragraph}
                {i === paragraphs.length - 1 ? '”' : null}
              </p>
            ))}
          </div>
          {shouldShowReadMore ? (
            <Link
              to="/reviews"
              aria-label={`Read more from ${review.author}'s review`}
              className="inline-block mt-3 text-sm font-semibold text-primary hover:underline"
            >
              Read more
            </Link>
          ) : null}
        </div>
      ) : null}

      <div className="mt-auto">
        {/* h3 under the section's h2. Light mode uses the approved deep gold gradient: the
            bright gradient measured about 1.84:1 on the gray-50 card. Dark keeps the original. */}
        <BrightPathGradientTitle
          as="h3"
          className="font-poppins font-bold text-lg"
          emphasis={theme === 'light' ? 'deep-gradient' : 'gradient'}
        >
          {review.author}
        </BrightPathGradientTitle>

        {/* Optional line if you add role/company later */}
        {(review.role || review.company) ? (
          <p className="text-sm text-muted-foreground">
            {[review.role, review.company].filter(Boolean).join(' • ')}
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">Client Review</p>
        )}
      </div>
    </motion.div>
  );
};

export default ReviewCard;
