export const VIRALSNAP_BASE_URL = 'https://getviralsnap.com';

export const VIRALSNAP_LINKS = {
  home: VIRALSNAP_BASE_URL,
  slideshowFeature: `${VIRALSNAP_BASE_URL}/features/tiktok-slideshow-generator`,
  hookDemoFeature: `${VIRALSNAP_BASE_URL}/features/hook-demo-video-maker`,
  analyze: `${VIRALSNAP_BASE_URL}/analyze`,
  hookTaxonomy: `${VIRALSNAP_BASE_URL}/resources/instagram-reel-hook-taxonomy`,
  pricing: `${VIRALSNAP_BASE_URL}/pricing`,
  signup: `${VIRALSNAP_BASE_URL}/signup`,
} as const;

export const SLIDESHOW_TEMPLATE_IDS = [
  'tpl-editorial-trends',
  'tpl-editorial-story',
  'tpl-pain-listicle',
  'tpl-before-after-switch',
  'tpl-pov-story',
  'tpl-buyers-comparison',
  'tpl-native-notes',
] as const;

export type SlideshowTemplateId = (typeof SLIDESHOW_TEMPLATE_IDS)[number];

export interface CuratedSlideshowTemplate {
  id: SlideshowTemplateId;
  name: string;
  category: string;
  recommendedSlideCount: number;
  bestFor: string;
  formula: string;
  defaultSolidTheme:
    | 'notes-paper'
    | 'tweet-card'
    | 'warm-linen'
    | 'soft-sage'
    | 'obsidian-minimal';
  defaultTextStyle:
    | 'TikTok Classic Bold'
    | 'Clean Editorial'
    | 'Apple Notes'
    | 'Highlight Pill';
}

export const CURATED_SLIDESHOW_TEMPLATES: readonly CuratedSlideshowTemplate[] = [
  {
    id: 'tpl-editorial-trends',
    name: 'Editorial Trends & Playbook',
    category: 'Editorial Playbook / Trends',
    recommendedSlideCount: 7,
    bestFor: 'High-save IG & TikTok carousels, SaaS marketing, curated playbooks',
    formula: 'Magazine Cover -> 5 Deep-Dive Slides -> Save/Try CTA',
    defaultSolidTheme: 'warm-linen',
    defaultTextStyle: 'Clean Editorial',
  },
  {
    id: 'tpl-editorial-story',
    name: 'Story-Driven Case Study',
    category: 'Founder Story / Deep Dive',
    recommendedSlideCount: 6,
    bestFor: 'Founder stories, product build narratives, before/after workflow breakdowns',
    formula: 'Editorial Cover -> The Problem -> Turning Point -> 2 Proof Slides -> Soft CTA',
    defaultSolidTheme: 'soft-sage',
    defaultTextStyle: 'Clean Editorial',
  },
  {
    id: 'tpl-pain-listicle',
    name: '5 Signs You Need to Switch',
    category: 'Pain-Point Listicle',
    recommendedSlideCount: 7,
    bestFor: 'High-save TikTok Photo Mode & DTC skincare/wellness',
    formula: 'Hook -> 4 Relatable Signs -> Product Reveal -> Soft CTA',
    defaultSolidTheme: 'obsidian-minimal',
    defaultTextStyle: 'TikTok Classic Bold',
  },
  {
    id: 'tpl-before-after-switch',
    name: 'Stop Buying X, Switch to This',
    category: 'Before / After Switch',
    recommendedSlideCount: 6,
    bestFor: 'TikTok Shop affiliate conversions & impulse gadgets',
    formula: 'Contrarian Stop -> Cost Math -> Product Demo -> Proof -> Soft CTA',
    defaultSolidTheme: 'warm-linen',
    defaultTextStyle: 'Highlight Pill',
  },
  {
    id: 'tpl-pov-story',
    name: 'POV: How I Finally Fixed It',
    category: 'POV / Story Discovery',
    recommendedSlideCount: 6,
    bestFor: 'Consumer mobile apps, SaaS, and personal story hooks',
    formula: 'POV Hook -> Failed Attempts -> Turning Point -> Product Demo -> Soft CTA',
    defaultSolidTheme: 'soft-sage',
    defaultTextStyle: 'TikTok Classic Bold',
  },
  {
    id: 'tpl-buyers-comparison',
    name: 'Cheap vs. Worth It Breakdown',
    category: "Buyer's Guide / Comparison",
    recommendedSlideCount: 6,
    bestFor: 'Side-by-side product differentiation & objection handling',
    formula: 'Comparison Hook -> 3 Side-by-Side Specs -> Real Result -> Direct Offer',
    defaultSolidTheme: 'obsidian-minimal',
    defaultTextStyle: 'Highlight Pill',
  },
  {
    id: 'tpl-native-notes',
    name: 'Apple Notes / Unpopular Truth',
    category: 'Native Notes / Tweet Aesthetic',
    recommendedSlideCount: 5,
    bestFor: 'Ultra-native organic reach with minimal ad fatigue',
    formula: 'Native Notes Hook -> Honest Checklist -> Subtle Product Mention -> Save CTA',
    defaultSolidTheme: 'notes-paper',
    defaultTextStyle: 'Apple Notes',
  },
] as const;

export const HOOK_DEMO_NICHES = [
  'Skincare / Beauty',
  'Kitchen / Food',
  'Ecommerce / Viral',
  'Apps / Productivity',
  'Wellness / Routine',
] as const;

export type HookDemoNiche = (typeof HOOK_DEMO_NICHES)[number];

export interface PrebuiltHookRecommendation {
  id: string;
  name: string;
  niche: HookDemoNiche;
  mood: string;
  durationSeconds: number;
}

export const PREBUILT_HOOK_CLIPS: readonly PrebuiltHookRecommendation[] = [
  {
    id: 'hook-mirror-realization',
    name: 'Mirror Realization',
    niche: 'Skincare / Beauty',
    mood: 'Relatable skin check & sudden aha moment',
    durationSeconds: 3.2,
  },
  {
    id: 'hook-kitchen-surprise',
    name: 'Kitchen Taste Reaction',
    niche: 'Kitchen / Food',
    mood: 'Genuine delighted taste test at sunlit counter',
    durationSeconds: 3.2,
  },
  {
    id: 'hook-scroll-stop',
    name: 'Mid-Scroll Double-Take',
    niche: 'Ecommerce / Viral',
    mood: 'Pattern-interrupt couch scroll pause toward camera',
    durationSeconds: 3.2,
  },
  {
    id: 'hook-desk-frustration',
    name: 'Overwhelmed Desk Sigh',
    niche: 'Apps / Productivity',
    mood: 'Relatable burnout pain point before clean workflow reveal',
    durationSeconds: 3.2,
  },
  {
    id: 'hook-unboxing-wow',
    name: 'First-Open Unboxing Wow',
    niche: 'Ecommerce / Viral',
    mood: 'Authentic TikTok Shop package opening smile',
    durationSeconds: 3.2,
  },
  {
    id: 'hook-morning-glow',
    name: 'Golden Morning Routine',
    niche: 'Wellness / Routine',
    mood: 'Calm sunlit aesthetic tray & aspirational routine',
    durationSeconds: 3.2,
  },
] as const;

export interface VoiceoverPersonaInfo {
  id: string;
  name: string;
  gender: 'Female' | 'Male';
  style: string;
  bestFor: string;
}

export const VOICEOVER_PERSONAS: readonly VoiceoverPersonaInfo[] = [
  {
    id: 'sia',
    name: 'Sia',
    gender: 'Female',
    style: 'Warm, gentle & reassuring friend',
    bestFor: 'Skincare, wellness & calm stories',
  },
  {
    id: 'chloe',
    name: 'Chloe',
    gender: 'Female',
    style: 'Chatty, friendly & conversational',
    bestFor: 'UGC hooks, TikTok Shop & lifestyle',
  },
  {
    id: 'zara',
    name: 'Zara',
    gender: 'Female',
    style: 'Warm, real-world conversation',
    bestFor: 'Food, home & honest testimonials',
  },
  {
    id: 'michael',
    name: 'Michael',
    gender: 'Male',
    style: 'Genuine, clear & approachable',
    bestFor: 'SaaS, apps & honest reviews',
  },
  {
    id: 'derek',
    name: 'Derek',
    gender: 'Male',
    style: 'Fun, punchy & high-energy host',
    bestFor: 'Gadgets, deals & scroll-stoppers',
  },
  {
    id: 'matilda',
    name: 'Matilda',
    gender: 'Female',
    style: 'Polished, pleasant & trustworthy',
    bestFor: 'DTC brands, routines & explainers',
  },
] as const;

export interface MusicTrackInfo {
  id: string;
  name: string;
  vibe: string;
  bpm: number;
  bestFor: string;
}

export const BACKGROUND_MUSIC_TRACKS: readonly MusicTrackInfo[] = [
  {
    id: 'upbeat-pop',
    name: 'Upbeat Pop',
    vibe: 'Bright & Scroll-Stopping',
    bpm: 118,
    bestFor: 'Product demos & viral hooks',
  },
  {
    id: 'tech-minimal',
    name: 'Tech Minimal',
    vibe: 'Clean & Crisp',
    bpm: 122,
    bestFor: 'SaaS, apps & screen walkthroughs',
  },
  {
    id: 'warm-lofi',
    name: 'Warm Lo-Fi',
    vibe: 'Mellow & Editorial',
    bpm: 86,
    bestFor: 'Food, skincare & cozy lifestyle',
  },
  {
    id: 'hype-beat',
    name: 'Hype Beat',
    vibe: 'Punchy & High-Energy',
    bpm: 130,
    bestFor: 'Bold pattern interrupts & drops',
  },
  {
    id: 'clean-chill',
    name: 'Clean Chill',
    vibe: 'Airy & Organic',
    bpm: 100,
    bestFor: 'Storytelling & honest reviews',
  },
] as const;

export function buildSlideshowStudioUrl(params: {
  templateId: SlideshowTemplateId;
  topic: string;
}): string {
  const url = new URL('/app/create', VIRALSNAP_BASE_URL);
  url.searchParams.set('format', 'slideshow');
  url.searchParams.set('template', params.templateId);
  url.searchParams.set('topic', params.topic.slice(0, 180));
  return url.toString();
}

export function buildHookDemoStudioUrl(params: { topic: string }): string {
  const url = new URL('/app/create', VIRALSNAP_BASE_URL);
  url.searchParams.set('format', 'hook-demo');
  url.searchParams.set('topic', params.topic.slice(0, 180));
  return url.toString();
}
