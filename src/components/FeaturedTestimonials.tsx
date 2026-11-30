import type { Review } from '@/types';
import { getFeaturedLabel } from '@/services/reviewData';

interface FeaturedTestimonialsProps {
  reviews: Review[];
  className?: string;
}

/**
 * Featured endorsements on /reviews (CLAUDE.md items 32–33).
 *
 * - Card surface: the approved off-white `#F9FAFB` (gray-50) in light mode, like the homepage,
 *   Contact and listing cards; dark mode keeps its navy gradient.
 * - Two columns from 1024px. When the count is odd, the last card spans both columns and its
 *   text is held to a comfortable measure (about 70 characters per line).
 * - Each paragraph is rendered as plain text (React escapes it); WordPress HTML is never injected.
 */
const FeaturedTestimonials = ({ reviews, className = 'mb-10' }: FeaturedTestimonialsProps) => {
  if (reviews.length === 0) return null;

  return (
    <section aria-labelledby="featured-reviews-heading" className={className}>
      <h2 id="featured-reviews-heading" className="sr-only">
        Featured reviews
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {reviews.map((review, index) => {
          const spansBoth = reviews.length % 2 === 1 && index === reviews.length - 1 && reviews.length > 1;
          const paragraphs = review.paragraphs?.length ? review.paragraphs : [review.quote || review.excerpt || ''].filter(Boolean);
          const byline = [review.role, review.company].filter(Boolean).join(' • ');
          const headingId = review.heading ? `featured-review-${review.id}-heading` : undefined;

          return (
            <article
              key={`featured-${review.id}`}
              aria-labelledby={headingId}
              aria-label={headingId ? undefined : `Review from ${review.author}`}
              className={`relative overflow-hidden rounded-2xl border border-primary/30 bg-gray-50 dark:bg-transparent dark:bg-gradient-to-br dark:from-[#111a31] dark:to-[#1A2238] p-6 md:p-8 shadow-xl text-left ${spansBoth ? 'lg:col-span-2' : ''}`}
            >
              <div className={spansBoth ? 'lg:max-w-[45rem] lg:mx-auto' : undefined}>
                <div className="text-xs uppercase tracking-wider text-primary font-semibold mb-3">
                  {getFeaturedLabel(review)}
                </div>
                {review.heading ? (
                  <h3
                    id={headingId}
                    className="font-poppins font-semibold text-xl md:text-2xl leading-snug tracking-normal text-gray-900 dark:text-white mb-4"
                  >
                    {review.heading}
                  </h3>
                ) : null}
                <blockquote className="mb-6 space-y-4">
                  {paragraphs.map((paragraph, i) => (
                    // Type classes on each <p>: the site's mobile paragraph rule would otherwise win.
                    <p key={i} className="text-base md:text-lg italic leading-relaxed text-gray-800 dark:text-gray-200">
                      {i === 0 ? '“' : null}
                      {paragraph}
                      {i === paragraphs.length - 1 ? '”' : null}
                    </p>
                  ))}
                </blockquote>
                <div className="flex items-center gap-3">
                  {review.photoUrl ? (
                    <img
                      src={review.photoUrl}
                      alt=""
                      width={48}
                      height={48}
                      loading="lazy"
                      className="w-12 h-12 rounded-lg object-cover border border-primary/20"
                    />
                  ) : null}
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{review.author}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {byline || 'Client Endorsement'}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default FeaturedTestimonials;
