import { z } from 'zod';
import {
  HOOK_DEMO_NICHES,
  SLIDESHOW_TEMPLATE_IDS,
} from '../data/studio-catalog.js';

export const auditHookInputSchema = z.object({
  hookText: z
    .string()
    .trim()
    .min(3, 'hookText must be at least 3 characters.')
    .max(300, 'hookText must be at most 300 characters.')
    .describe(
      'The opening line, Slide 1 headline, or first-3-second text overlay to classify and audit.'
    ),
  format: z
    .enum(['slideshow', 'hook-demo', 'reel', 'tiktok'])
    .default('tiktok')
    .describe(
      'Target short-form format: TikTok Photo Mode slideshow, Hook + Demo video, Instagram Reel, or TikTok clip.'
    ),
  productContext: z
    .string()
    .trim()
    .max(500, 'productContext must be at most 500 characters.')
    .optional()
    .describe(
      'Optional short description of the real product, audience, or pain point so rewrite angles stay product-grounded.'
    ),
  language: z
    .enum(['en', 'zh'])
    .default('en')
    .describe('Preferred language for audit feedback and rewrite directions.'),
});

export type AuditHookInput = z.infer<typeof auditHookInputSchema>;

export const planSlideshowInputSchema = z.object({
  productName: z
    .string()
    .trim()
    .min(1, 'productName is required.')
    .max(120, 'productName must be at most 120 characters.')
    .describe('Real product or brand name to ground the slideshow plan.'),
  productDescription: z
    .string()
    .trim()
    .min(10, 'productDescription must be at least 10 characters.')
    .max(1000, 'productDescription must be at most 1000 characters.')
    .describe(
      'Concise factual description of what the product does and who it is for.'
    ),
  keyBenefits: z
    .array(
      z
        .string()
        .trim()
        .min(2, 'Each benefit must be at least 2 characters.')
        .max(180, 'Each benefit must be at most 180 characters.')
    )
    .min(1, 'Provide at least 1 verifiable product benefit.')
    .max(6, 'Provide at most 6 product benefits.')
    .describe('1 to 6 real, verifiable product benefits or differentiators.'),
  painPoints: z
    .array(
      z
        .string()
        .trim()
        .min(2, 'Each pain point must be at least 2 characters.')
        .max(180, 'Each pain point must be at most 180 characters.')
    )
    .max(6, 'Provide at most 6 pain points.')
    .optional()
    .default([])
    .describe('Optional customer pain points or frustrations the product solves.'),
  goal: z
    .enum([
      'Drive Product Sales',
      'TikTok Shop Affiliate',
      'App Downloads',
      'Save & Share Organic Reach',
    ])
    .default('Drive Product Sales')
    .describe('Primary campaign goal for the TikTok / Instagram slideshow.'),
  aspectRatio: z
    .enum(['9:16', '4:5'])
    .default('9:16')
    .describe('Output aspect ratio: 9:16 for TikTok Photo Mode or 4:5 for Instagram Carousel.'),
  styleMode: z
    .enum(['editorial', 'ugc-overlay'])
    .default('editorial')
    .describe('Visual pacing style: clean editorial layout or native UGC text overlay.'),
  templateId: z
    .enum(SLIDESHOW_TEMPLATE_IDS)
    .optional()
    .describe('Optional curated ViralSnap slideshow template ID to lock the structure.'),
  claimsToAvoid: z
    .string()
    .trim()
    .max(500, 'claimsToAvoid must be at most 500 characters.')
    .optional()
    .describe('Optional compliance guardrails or forbidden claims to exclude from copy.'),
});

export type PlanSlideshowInput = z.infer<typeof planSlideshowInputSchema>;

export const planHookDemoVideoInputSchema = z.object({
  productName: z
    .string()
    .trim()
    .min(1, 'productName is required.')
    .max(120, 'productName must be at most 120 characters.')
    .describe('Real product or app name shown in the demo clips.'),
  productDescription: z
    .string()
    .trim()
    .min(10, 'productDescription must be at least 10 characters.')
    .max(1000, 'productDescription must be at most 1000 characters.')
    .describe('Factual description of what the demo footage actually proves.'),
  niche: z
    .enum(HOOK_DEMO_NICHES)
    .default('Ecommerce / Viral')
    .describe('Product category used to match ViralSnap 3s hooks, voices, and BGM.'),
  demoClipCount: z
    .number()
    .int('demoClipCount must be an integer.')
    .min(1, 'demoClipCount must be between 1 and 5.')
    .max(5, 'demoClipCount must be between 1 and 5.')
    .default(3)
    .describe('Number of real product demo clips (1 to 5) paired after the 3-second visual hook.'),
  variantCount: z
    .number()
    .int('variantCount must be an integer.')
    .min(3, 'variantCount must be between 3 and 5.')
    .max(5, 'variantCount must be between 3 and 5.')
    .default(3)
    .describe('Number of distinct A/B hook test variants to plan (3 to 5).'),
  audioMode: z
    .enum(['voiceover', 'music', 'original'])
    .default('voiceover')
    .describe('Audio strategy: AI voiceover + auto-ducked BGM, music-only, or original clip audio.'),
  claimsToAvoid: z
    .string()
    .trim()
    .max(500, 'claimsToAvoid must be at most 500 characters.')
    .optional()
    .describe('Optional restricted claims or words to avoid across all variants.'),
});

export type PlanHookDemoVideoInput = z.infer<typeof planHookDemoVideoInputSchema>;

export const checkCreativeGuardrailsInputSchema = z.object({
  content: z
    .string()
    .trim()
    .min(5, 'content must be at least 5 characters.')
    .max(8000, 'content must be at most 8000 characters.')
    .describe(
      'Draft hook, slide copy, voiceover script, or post caption to audit before publishing.'
    ),
  format: z
    .enum(['slideshow', 'hook-demo', 'reel_script', 'caption'])
    .default('reel_script')
    .describe('Asset format used to apply readability and pacing thresholds.'),
  platform: z
    .enum(['tiktok', 'instagram', 'both'])
    .default('both')
    .describe('Target publishing platform(s) for formatting and compliance heuristics.'),
  claimsToAvoid: z
    .array(
      z
        .string()
        .trim()
        .min(1, 'Each forbidden claim must be non-empty.')
        .max(120, 'Each forbidden claim must be at most 120 characters.')
    )
    .max(20, 'Provide at most 20 custom forbidden claims.')
    .optional()
    .default([])
    .describe('Optional brand-specific forbidden words or compliance terms to check against.'),
  strictness: z
    .enum(['standard', 'strict'])
    .default('standard')
    .describe('Review strictness: standard for organic tests or strict for paid ads and regulated niches.'),
});

export type CheckCreativeGuardrailsInput = z.infer<
  typeof checkCreativeGuardrailsInputSchema
>;
