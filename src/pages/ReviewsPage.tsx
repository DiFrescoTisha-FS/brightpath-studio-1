'use client';

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAppStore } from '@/store/appStore';
import { useReviews } from '@/hooks/useReviews';
import { Button } from '@/components/ui/button';
import BrightPathGradientTitle from '@/components/BrightPathGradientTitle';
import ReviewCard from '@/components/ReviewCard';
import FeaturedTestimonials from '@/components/FeaturedTestimonials';
import { splitFeaturedReviews } from '@/components/featuredTestimonials.utils';
import { PageMeta } from '@/components/PageMeta';

const ReviewsPage = () => {
  const { theme } = useAppStore();
  const { reviews, loading, error } = useReviews();

  const buttonClasses =
    theme === 'dark'
      ? 'bg-primary text-primary-foreground hover:bg-primary/90 text-shadow-md'
      : 'bg-primary border-2 border-primary text-secondary hover:bg-primary/90 text-shadow-md';

  const { featuredReviews, remainingReviews } = splitFeaturedReviews(reviews);
  // Grey copy on the champagne ground: the approved light lede colour (as the
  // Portfolio and Social Media subtitles). text-muted-foreground measured 4.44:1
  // on champagne (4.76:1 on the old white). Dark mode keeps its colour.
  const mutedText = theme === 'light' ? 'text-[rgba(26,34,56,0.82)]' : 'text-muted-foreground';

  return (
    // Full-width page ground: champagne in light mode (CLAUDE.md item 28). The
    // body behind it stays untouched for the deferred case studies.
    <div className={theme === 'light' ? 'bg-champagne' : undefined}>
    <div className="container py-16 pt-28">
      <PageMeta
        title="Client Reviews"
        description="Real feedback from real clients — what it's like to work with Tisha at BrightPath Web Studio. Featured endorsements and the full review collection."
        path="/reviews"
      />
      <motion.section
        className="text-center mb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <BrightPathGradientTitle
          as="h1"
          className="text-4xl md:text-6xl font-poppins font-bold mb-4"
          gradientWords={['Clients']}
          // Light: the approved deep gold (the bright gradient measured 1.79:1 on champagne).
          emphasis={theme === 'light' ? 'deep-gradient' : 'gradient'}
        >
          What Our Clients Say
        </BrightPathGradientTitle>

        <p className={`text-lg ${mutedText} max-w-3xl mx-auto`}>
          Hearing from our clients is the ultimate reward. Their success stories are the foundation of our
          mission to illuminate the digital world.
        </p>
      </motion.section>

      {loading && (
        <div className={`text-center text-lg ${mutedText}`}>Loading reviews...</div>
      )}

      {/* Error text: red-700 on champagne (light), red-400 on the dark ground. The shared --destructive red failed in both (3.51:1 / 1.60:1). */}
      {error && (
        <div className={`text-center text-lg ${theme === 'light' ? 'text-[#b91c1c]' : 'text-[#f87171]'}`}>
          Failed to load reviews. Please try again later.
        </div>
      )}

      {!loading && !error && reviews?.length > 0 && (
        <>
          <FeaturedTestimonials reviews={featuredReviews} />

          {remainingReviews.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {remainingReviews.map((review) => (
                <ReviewCard key={review.id} review={review} showFullQuote />
              ))}
            </div>
          )}
        </>
      )}

      {!loading && !error && (!reviews || reviews.length === 0) && (
        <div className={`text-center text-lg ${mutedText}`}>No reviews to display yet.</div>
      )}

      <div className="text-center mt-12 flex flex-col items-center gap-4">
        <Link to="/contact">
          <Button size="lg" className={buttonClasses}>
            Start Your Project
          </Button>
        </Link>
        <Link to="/">
          <Button size="lg" variant="link">
            Return to Homepage
          </Button>
        </Link>
      </div>
    </div>
    </div>
  );
};

export default ReviewsPage;
