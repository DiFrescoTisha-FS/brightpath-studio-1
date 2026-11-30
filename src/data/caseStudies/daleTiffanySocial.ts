import type { SocialMediaCaseStudy } from '@/types/caseStudy';
import { buildCloudinaryUrl, buildCloudinaryVideoUrl, buildCloudinaryVideoStillUrl } from '@/utils/cloudinary';

export const daleTiffanySocialCaseStudy: SocialMediaCaseStudy = {
  id: 'dale-tiffany-social',
  slug: 'dale-tiffany-social-media',
  type: 'social-media',
  title: 'Dale Tiffany Social Media',
  heroBackground: '/social-media/dale-tiffany/dt-hero-bg.avif',
  heroBackgroundPosition: 'top center',
  client: 'Dale Tiffany',
  industry: 'Luxury Lighting',
  category: 'Social Media Management',
  description:
    'Strategic cross-platform social media content for a luxury lighting brand, focused on evergreen discovery, search visibility, and long-term brand storytelling across Instagram, Facebook Reels, and TikTok.',
  featuredImage: '/social-media/dale-tiffany/featured.avif',
  hoverImage: '/social-media/dale-tiffany/hover.avif',
  tags: ['Content Creation', 'Instagram', 'Facebook', 'TikTok', 'Product Photography', 'Luxury Brand'],
  platforms: ['facebook', 'instagram', 'linkedin', 'tiktok'],
  skills: [
    'Social Media Management',
    'Content Creation',
    'Caption Writing',
    'Canva',
    'Adobe Creative Tools',
    'Instagram',
    'Facebook',
    'LinkedIn',
    'Short-Form Video Editing',
    'Content Scheduling',
    'Content Calendar Management',
    'Social Media Analytics',
    'Audience Engagement',
    'WordPress',
  ],
  role: 'Social Media Content Strategist',
  strategySummary:
    'Built Dale Tiffany\'s social media presence from the ground up — strategy centered on visual storytelling, product craftsmanship highlights, and brand heritage content to establish initial visibility and grow engagement among design-focused audiences.',
  quickImpact: [
    { label: 'Posts Published', value: '68' },
    { label: 'Total Impressions', value: '2.98K' },
    { label: 'Total Likes', value: '199' },
    { label: 'New Followers', value: '11' },
    { label: 'Total Comments', value: '38' },
  ],
  campaignPeriod: 'Launched March 2026 — ongoing',
  postFrequency: '~15-20 posts per week across all platforms',

  overview: `Dale Tiffany is a premier luxury lighting manufacturer known for its exquisite Tiffany-style lamps and home décor. When BrightPath began working with the brand, Dale Tiffany had no active social media presence — no Facebook, Instagram, LinkedIn, or TikTok content driving discovery or engagement online.

BrightPath built and launched Dale Tiffany's social program from the ground up: establishing brand-aligned profiles across all four platforms, developing a content cadence focused on craftsmanship and timeless design, and producing the original photography, video, and copy that powers every post.

The 30-day reporting period (Apr 20 – May 19, 2026) reflects early-stage growth of the newly active platforms: 68 published posts generated 2.98K total impressions, 199 likes, and 38 comments — adding 11 new followers as the audience builds from zero baseline. Performance reflects a steady drumbeat of evergreen and seasonal content built to drive long-term brand visibility among design-focused audiences.`,

  goals: [
    'Increase brand awareness and reach among interior design enthusiasts',
    'Showcase product craftsmanship through high-quality visual content',
    'Drive meaningful engagement and expand brand discovery among new, design-focused audiences',
    'Generate traffic to retail partner websites',
    'Establish Dale Tiffany as a thought leader in luxury home lighting',
    'Create seasonal campaigns aligned with home decor trends',
  ],

  deliverables: [
    {
      title: 'Content Calendar (Monthly)',
      description: 'Content planning and thematic direction for evergreen and seasonal posts',
    },
    {
      title: 'Product Photography',
      description: 'Professional lifestyle and product shots showcasing lamps in beautifully styled settings.',
    },
    {
      title: 'Video Reels',
      description: 'Engaging short-form video content featuring product reveals, styling tips, and behind-the-scenes.',
    },
    {
      title: 'Story Content',
      description: 'Select story and short-form content supporting product storytelling and brand presence',
    },
    {
      title: 'Community Management',
      description: 'Audience monitoring and engagement during active posting periods',
    },
    {
      title: 'Performance Reports',
      description: 'Performance review and insights focused on reach patterns, discovery behavior, and long-term content visibility across platforms.',
    },
  ],

  process: [
    {
      step: 1,
      title: 'Brand Discovery',
      description: 'Deep dive into Dale Tiffany\'s brand identity, target audience, competitors, and unique selling propositions.',
    },
    {
      step: 2,
      title: 'Content Strategy',
      description: 'Development of content pillars, posting schedule, and campaign themes aligned with business goals.',
    },
    {
      step: 3,
      title: 'Creative Production',
      description: 'Professional photography and video production showcasing products in aspirational settings.',
    },
    {
      step: 4,
      title: 'Content Publishing',
      description: 'Strategic posting with optimized captions, hashtags, and timing for maximum reach.',
    },
    {
      step: 5,
      title: 'Community Engagement',
      description: 'Active monitoring and engagement with followers to build authentic relationships.',
    },
    {
      step: 6,
      title: 'Analysis & Optimization',
      description: 'Regular performance analysis and strategy refinement based on data insights.',
    },
  ],

  metrics: {
    impressions: '2.98K',
    likes: '199',
    followers: '11',
    comments: '38',
    reportingPeriod: 'Apr 20 – May 19, 2026 (30 days)',
  },

  results: [
    'Launched Dale Tiffany\'s social media presence from zero — built brand-aligned profiles on Facebook, Instagram, LinkedIn, and TikTok where the brand previously had none',
    'Published 68 posts during the 30-day reporting period (Apr 20 – May 19, 2026): Facebook 36, Instagram 22, LinkedIn 10',
    'Generated 2.98K total impressions (Facebook 1.53K, Instagram 1.37K, LinkedIn 78) and reached 1.78K accounts across the multi-platform content mix',
    'Instagram Post Reach grew 92.29% month-over-month — the strongest platform performance gain in the period',
    'Drove 199 total likes (Facebook 97, Instagram 92, LinkedIn 10) and 38 comments across published content as the audience builds from zero',
    'Added 11 new followers in 30 days — 6 from LinkedIn and 5 from Facebook — reflecting early-stage audience expansion on professional and community-focused channels',
  ],

  contentSamples: [
    {
      id: 'dt-social-7',
      type: 'image',
      src: '/social-media/dale-tiffany/post-7.avif',
      alt: 'Modern interior with Dale Tiffany floor lamp',
      platform: 'instagram',
    },

    {
      id: 'dt-social-slide-3',
      type: 'image',
      src: buildCloudinaryUrl('brightpath/portfolio/social-media/dale-tiffany/Slide-3_ecr448', { width: 1200 }),
      alt: 'Dale Tiffany lamp feature post',
      platform: 'instagram',
    },
    {
      id: 'dt-social-slide-4',
      type: 'image',
      src: buildCloudinaryUrl('brightpath/portfolio/social-media/dale-tiffany/SLIDE-4_txq8bi', { width: 1200 }),
      alt: 'Dale Tiffany lamp feature post',
      platform: 'instagram',
    },
    {
      id: 'dt-social-15',
      type: 'image',
      src: '/social-media/dale-tiffany/post-15.avif',
      alt: 'Modern interior with Dale Tiffany floor lamp',
      platform: 'instagram',
    },
    {
      id: 'dt-social-lit-slide-2',
      type: 'image',
      src: buildCloudinaryUrl('brightpath/portfolio/social-media/dale-tiffany/Lit-slide-2_mhkdyv', { width: 1200 }),
      alt: 'Lit Dale Tiffany stained glass lamp display',
      platform: 'instagram',
    },
    {
      id: 'dt-social-lit',
      type: 'image',
      src: buildCloudinaryUrl('brightpath/portfolio/social-media/dale-tiffany/Lit_oushg9', { width: 1200 }),
      alt: 'Lit Dale Tiffany stained glass lamp',
      platform: 'instagram',
    },
    {
      id: 'dt-social-stand-alone',
      type: 'image',
      src: buildCloudinaryUrl('brightpath/portfolio/social-media/dale-tiffany/STAND-ALONE_nqdmkp', { width: 1200 }),
      alt: 'Stand-alone Dale Tiffany lamp product shot',
      platform: 'facebook',
    },
    {
      id: 'dt-social-slide-3-variant',
      type: 'image',
      src: buildCloudinaryUrl('brightpath/portfolio/social-media/dale-tiffany/slide_3_go9ruv', { width: 1200 }),
      alt: 'Dale Tiffany product slide',
      platform: 'instagram',
    },
        {
      id: 'dt-social-1',
      type: 'image',
      src: '/social-media/dale-tiffany/post-1.avif',
      alt: 'Tiffany-style lamp in elegant living room setting',
      platform: 'instagram',
    },
    {
      id: 'dt-social-cats',
      type: 'image',
      src: buildCloudinaryUrl('brightpath/portfolio/social-media/dale-tiffany/CATS__SLIDE_huh4aq', { width: 1200 }),
      alt: 'Cats featured alongside a Dale Tiffany lamp',
      platform: 'instagram',
    },
    {
      id: 'dt-social-video-christmas-mosaic',
      type: 'video',
      src: buildCloudinaryVideoUrl('v1796016372/brightpath/portfolio/social-media/dale-tiffany/reels/3-Christmas_Mosaic_Set_REEL_1_im0vhm'),
      thumbnail: buildCloudinaryVideoStillUrl('v1796016372/brightpath/portfolio/social-media/dale-tiffany/reels/3-Christmas_Mosaic_Set_REEL_1_im0vhm', { second: 29, cropY: 400 }),
      alt: 'Christmas Mosaic reel',
      platform: 'instagram',
    },
    {
      id: 'dt-social-video-cordelia',
      type: 'video',
      src: buildCloudinaryVideoUrl('v1796016746/brightpath/portfolio/social-media/dale-tiffany/reels/4-Cordelia_REEL_hs1n8v'),
      thumbnail: buildCloudinaryVideoStillUrl('v1796016746/brightpath/portfolio/social-media/dale-tiffany/reels/4-Cordelia_REEL_hs1n8v', { second: 10, cropY: 320 }),
      alt: 'Cordelia reel',
      platform: 'instagram',
    },
    {
      id: 'dt-social-video-peacock-tg',
      type: 'video',
      src: buildCloudinaryVideoUrl('v1796016842/brightpath/portfolio/social-media/dale-tiffany/reels/7-Peacock_TG_new_retail_name_a5ieed'),
      thumbnail: buildCloudinaryVideoStillUrl('v1796016842/brightpath/portfolio/social-media/dale-tiffany/reels/7-Peacock_TG_new_retail_name_a5ieed', { second: 25, cropY: 320 }),
      alt: 'Peacock TG reel',
      platform: 'tiktok',
    },
    {
      id: 'dt-social-video-benezian-hummingbird',
      type: 'video',
      src: buildCloudinaryVideoUrl('v1796015952/brightpath/portfolio/social-media/dale-tiffany/reels/1-Benezian_Hummingbird_REEL_pyl2v8'),
      thumbnail: buildCloudinaryVideoStillUrl('v1796015952/brightpath/portfolio/social-media/dale-tiffany/reels/1-Benezian_Hummingbird_REEL_pyl2v8', { second: 20, cropY: 420 }),
      alt: 'Benezian Hummingbird reel',
      platform: 'tiktok',
    },
    {
      id: 'dt-social-video-briar-dragonfly',
      type: 'video',
      src: buildCloudinaryVideoUrl('v1796016280/brightpath/portfolio/social-media/dale-tiffany/reels/Briar_Dragonfly_with_new_retail_name_wca9fq'),
      thumbnail: buildCloudinaryVideoStillUrl('v1796016280/brightpath/portfolio/social-media/dale-tiffany/reels/Briar_Dragonfly_with_new_retail_name_wca9fq', { second: 16.5, cropY: 360 }),
      alt: 'Briar Dragonfly reel',
      platform: 'tiktok',
    },
    {
      id: 'dt-social-video-fairy',
      type: 'video',
      src: buildCloudinaryVideoUrl('v1796016811/brightpath/portfolio/social-media/dale-tiffany/reels/5-Fairy_REEL_tjwa5o'),
      thumbnail: buildCloudinaryVideoStillUrl('v1796016811/brightpath/portfolio/social-media/dale-tiffany/reels/5-Fairy_REEL_tjwa5o', { second: 27, cropY: 420 }),
      alt: 'Fairy reel',
      platform: 'tiktok',
    },
    {
      id: 'dt-social-video-florieta',
      type: 'video',
      src: buildCloudinaryVideoUrl('v1796017031/brightpath/portfolio/social-media/dale-tiffany/reels/6-Florieta_REEL_qit3uu'),
      thumbnail: buildCloudinaryVideoStillUrl('v1796017031/brightpath/portfolio/social-media/dale-tiffany/reels/6-Florieta_REEL_qit3uu', { second: 23, cropY: 160 }),
      alt: 'Florieta reel',
      platform: 'tiktok',
    },
    {
      id: 'dt-social-video-saujon',
      type: 'video',
      src: buildCloudinaryVideoUrl('v1796016916/brightpath/portfolio/social-media/dale-tiffany/reels/10-Saujon_REEL_xucije'),
      thumbnail: buildCloudinaryVideoStillUrl('v1796016916/brightpath/portfolio/social-media/dale-tiffany/reels/10-Saujon_REEL_xucije', { second: 17, cropY: 240 }),
      alt: 'Saujon reel',
      platform: 'tiktok',
    },
    {
      id: 'dt-social-video-pondside-frog',
      type: 'video',
      src: buildCloudinaryVideoUrl('v1796016859/brightpath/portfolio/social-media/dale-tiffany/reels/8-Pondside_Frog_REEL_iqxbz9'),
      thumbnail: buildCloudinaryVideoStillUrl('v1796016859/brightpath/portfolio/social-media/dale-tiffany/reels/8-Pondside_Frog_REEL_iqxbz9', { second: 18, cropY: 480 }),
      alt: 'Pondside Frog reel',
      platform: 'tiktok',
    },
    {
      id: 'dt-social-video-rose-bush',
      type: 'video',
      src: buildCloudinaryVideoUrl('v1796016896/brightpath/portfolio/social-media/dale-tiffany/reels/9-Rose_Bush_REEL-1_2_krlhki'),
      thumbnail: buildCloudinaryVideoStillUrl('v1796016896/brightpath/portfolio/social-media/dale-tiffany/reels/9-Rose_Bush_REEL-1_2_krlhki', { second: 22, cropY: 160 }),
      alt: 'Rose Bush reel',
      platform: 'tiktok',
    },
  ],

  testimonial: {
    quote: 'BrightPath transformed our social media presence completely. The quality of content and engagement we\'re seeing now is beyond what we imagined.',
    author: 'Marketing Director',
    role: 'Dale Tiffany',
  },
};
