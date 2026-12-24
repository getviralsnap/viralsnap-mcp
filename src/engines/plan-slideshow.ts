import {
  CURATED_SLIDESHOW_TEMPLATES,
  VIRALSNAP_LINKS,
  buildSlideshowStudioUrl,
  type CuratedSlideshowTemplate,
  type SlideshowTemplateId,
} from '../data/studio-catalog.js';
import type { PlanSlideshowInput } from '../schemas/tool-schemas.js';

function selectTemplate(input: PlanSlideshowInput): CuratedSlideshowTemplate {
  if (input.templateId) {
    const exact = CURATED_SLIDESHOW_TEMPLATES.find((t) => t.id === input.templateId);
    if (exact) return exact;
  }

  let preferredId: SlideshowTemplateId = 'tpl-pain-listicle';
  if (input.goal === 'TikTok Shop Affiliate') {
    preferredId = 'tpl-before-after-switch';
  } else if (input.goal === 'App Downloads') {
    preferredId = 'tpl-pov-story';
  } else if (input.goal === 'Save & Share Organic Reach') {
    preferredId = input.styleMode === 'editorial' ? 'tpl-editorial-trends' : 'tpl-native-notes';
  } else if (input.styleMode === 'editorial') {
    preferredId = 'tpl-editorial-story';
  }

  return (
    CURATED_SLIDESHOW_TEMPLATES.find((t) => t.id === preferredId) ??
    CURATED_SLIDESHOW_TEMPLATES[0]
  );
}

function buildHashtags(productName: string, goal: PlanSlideshowInput['goal']): string[] {
  const cleanBrand = productName
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fff]+/g, '')
    .slice(0, 24);
  const goalTags: Record<PlanSlideshowInput['goal'], string[]> = {
    'Drive Product Sales': ['#productfinds', '#honestreview', '#dtcbrands'],
    'TikTok Shop Affiliate': ['#tiktokmademebuyit', '#tiktokshopfinds', '#worthit'],
    'App Downloads': ['#appfinds', '#productivitytips', '#indieapps'],
    'Save & Share Organic Reach': ['#saveforlater', '#creatorplaybook', '#contenttips'],
  };

  const tags = [...goalTags[goal], '#tiktokslideshow'];
  if (cleanBrand.length >= 2) {
    tags.unshift(`#${cleanBrand}`);
  }
  return tags.slice(0, 5);
}

export function runPlanSlideshow(input: PlanSlideshowInput) {
  const template = selectTemplate(input);
  const primaryBenefit = input.keyBenefits[0];
  const secondaryBenefit = input.keyBenefits[1] ?? input.keyBenefits[0];
  const tertiaryBenefit = input.keyBenefits[2] ?? secondaryBenefit;
  const primaryPain =
    input.painPoints[0] ?? `wasting time and money on solutions that do not deliver ${primaryBenefit.toLowerCase()}`;
  const secondaryPain =
    input.painPoints[1] ?? `settling for workarounds instead of ${secondaryBenefit.toLowerCase()}`;
  const hashtags = buildHashtags(input.productName, input.goal);

  const softCtaByGoal: Record<PlanSlideshowInput['goal'], string> = {
    'Drive Product Sales': `Save this checklist and check ${input.productName} when you are ready to switch.`,
    'TikTok Shop Affiliate': `Tap to compare ${input.productName} specs before your next restock.`,
    'App Downloads': `Bookmark this workflow and try ${input.productName} on your next session.`,
    'Save & Share Organic Reach': `Save this carousel for reference and share it with someone testing the same routine.`,
  };

  const softCta = softCtaByGoal[input.goal];

  const variants = [
    {
      variantId: 'variant-1-curiosity-gap',
      angleLabel: 'Curiosity Gap',
      hookFamily: '02 · Curiosity / Open Loop',
      title: `3 signs it is time to switch to ${input.productName}`,
      rationale:
        'Opens an observable information loop so viewers swipe through relatable friction before seeing the real product.',
      slides: [
        {
          slideNumber: 1,
          role: 'Cover / Hook',
          layout: input.styleMode === 'editorial' ? 'cover-triptych' : 'full-bleed',
          headlineDraft: `The quiet reason ${primaryPain} keeps happening (and the simple swap)`,
          visualDirection: 'Clean real-world context photo with crisp, scannable Slide 1 headline.',
          preferRealProductPhoto: false,
        },
        {
          slideNumber: 2,
          role: 'Pain Signal 1',
          layout: input.styleMode === 'editorial' ? 'split-text-left' : 'full-bleed',
          headlineDraft: `1. ${primaryPain}`,
          visualDirection: 'Relatable everyday problem scene; keep text under 14 words.',
          preferRealProductPhoto: false,
        },
        {
          slideNumber: 3,
          role: 'Pain Signal 2',
          layout: input.styleMode === 'editorial' ? 'split-image-left' : 'full-bleed',
          headlineDraft: `2. ${secondaryPain}`,
          visualDirection: 'Detail crop showing the friction point clearly.',
          preferRealProductPhoto: false,
        },
        {
          slideNumber: 4,
          role: 'Product Reveal & Proof',
          layout: input.styleMode === 'editorial' ? 'stack-image-top' : 'full-bleed',
          headlineDraft: `How ${input.productName} handles it: ${primaryBenefit}`,
          visualDirection: `Use a real photo or screen capture of ${input.productName} in natural daylight.`,
          preferRealProductPhoto: true,
        },
        {
          slideNumber: 5,
          role: 'Secondary Benefit',
          layout: input.styleMode === 'editorial' ? 'split-text-left' : 'full-bleed',
          headlineDraft: `Plus: ${secondaryBenefit}`,
          visualDirection: `Close-up detail shot highlighting ${input.productName} texture, UI, or build.`,
          preferRealProductPhoto: true,
        },
        {
          slideNumber: 6,
          role: 'Soft Native CTA',
          layout: 'cta-outro',
          headlineDraft: softCta,
          visualDirection: `Clean product hero frame with calm brand sign-off.`,
          preferRealProductPhoto: true,
        },
      ],
      captionDraft: `Most people blame the wrong step when dealing with ${primaryPain}. Switching to ${input.productName} made ${primaryBenefit.toLowerCase()} noticeably simpler.`,
      hashtags,
    },
    {
      variantId: 'variant-2-contrarian-proof',
      angleLabel: 'Contrarian Proof',
      hookFamily: '05 · Contrarian Reframe',
      title: `Stop overcomplicating your routine—try ${input.productName} instead`,
      rationale:
        'Challenges an expensive or noisy default habit and backs the reframe with concrete product facts.',
      slides: [
        {
          slideNumber: 1,
          role: 'Contrarian Hook',
          layout: input.styleMode === 'editorial' ? 'cover-triptych' : 'full-bleed',
          headlineDraft: `Stop overpaying to fix ${primaryPain}`,
          visualDirection: 'Bold, high-contrast Slide 1 layout with immediate thumb-stop clarity.',
          preferRealProductPhoto: false,
        },
        {
          slideNumber: 2,
          role: 'The Real Bottleneck',
          layout: input.styleMode === 'editorial' ? 'split-text-left' : 'full-bleed',
          headlineDraft: `Why the usual approach stalls: ${secondaryPain}`,
          visualDirection: 'Simple comparison visual or honest notes-style breakdown.',
          preferRealProductPhoto: false,
        },
        {
          slideNumber: 3,
          role: 'Observable Mechanism',
          layout: input.styleMode === 'editorial' ? 'split-image-left' : 'full-bleed',
          headlineDraft: `${input.productName} focuses on what actually matters: ${primaryBenefit}`,
          visualDirection: `Real product-in-use photo of ${input.productName}.`,
          preferRealProductPhoto: true,
        },
        {
          slideNumber: 4,
          role: 'Proof Point 2',
          layout: input.styleMode === 'editorial' ? 'stack-image-top' : 'full-bleed',
          headlineDraft: `What you notice next: ${tertiaryBenefit}`,
          visualDirection: `Real customer-style angle or crisp UI/packaging proof.`,
          preferRealProductPhoto: true,
        },
        {
          slideNumber: 5,
          role: 'Soft Native CTA',
          layout: 'cta-outro',
          headlineDraft: softCta,
          visualDirection: 'Calm closing card with clear save/check prompt.',
          preferRealProductPhoto: true,
        },
      ],
      captionDraft: `Unpopular take: you rarely need a 5-step workaround when one well-built tool solves ${primaryPain}. Here is how ${input.productName} keeps it grounded.`,
      hashtags,
    },
    {
      variantId: 'variant-3-story-pov',
      angleLabel: 'Story POV',
      hookFamily: '08 · Story / Situation Entry',
      title: `POV: You finally solved ${primaryPain}`,
      rationale:
        'Drops the viewer directly into a lived-in first-person turning point for native TikTok Photo Mode engagement.',
      slides: [
        {
          slideNumber: 1,
          role: 'POV Hook',
          layout: input.styleMode === 'editorial' ? 'cover-triptych' : 'full-bleed',
          headlineDraft: `POV: You finally stopped dealing with ${primaryPain}`,
          visualDirection: 'Candid lifestyle or workspace opening shot; natural creator tone.',
          preferRealProductPhoto: false,
        },
        {
          slideNumber: 2,
          role: 'Before State',
          layout: input.styleMode === 'editorial' ? 'split-text-left' : 'full-bleed',
          headlineDraft: `Before: constantly fighting ${secondaryPain}`,
          visualDirection: 'Relatable everyday snapshot of the old friction.',
          preferRealProductPhoto: false,
        },
        {
          slideNumber: 3,
          role: 'Turning Point',
          layout: input.styleMode === 'editorial' ? 'split-image-left' : 'full-bleed',
          headlineDraft: `The swap: brought ${input.productName} into the daily routine`,
          visualDirection: `Real candid photo of ${input.productName} in context.`,
          preferRealProductPhoto: true,
        },
        {
          slideNumber: 4,
          role: 'Concrete Payoff',
          layout: input.styleMode === 'editorial' ? 'stack-image-top' : 'full-bleed',
          headlineDraft: `Biggest difference: ${primaryBenefit}`,
          visualDirection: `Close-up showing ${input.productName} actively solving the step.`,
          preferRealProductPhoto: true,
        },
        {
          slideNumber: 5,
          role: 'Bonus Detail',
          layout: input.styleMode === 'editorial' ? 'split-text-left' : 'full-bleed',
          headlineDraft: `Bonus I did not expect: ${secondaryBenefit}`,
          visualDirection: 'Authentic secondary proof image or packaging detail.',
          preferRealProductPhoto: true,
        },
        {
          slideNumber: 6,
          role: 'Soft Native CTA',
          layout: 'cta-outro',
          headlineDraft: softCta,
          visualDirection: 'Minimal closing slide that invites saves without hard ad-speak.',
          preferRealProductPhoto: true,
        },
      ],
      captionDraft: `Took way too long to fix ${primaryPain}, honestly. Sharing the exact ${input.productName} routine in case you are stuck in the same loop.`,
      hashtags,
    },
  ];

  const studioUrl = buildSlideshowStudioUrl({
    templateId: template.id,
    topic: `${input.productName}: ${primaryBenefit}`,
  });

  return {
    productName: input.productName,
    aspectRatio: input.aspectRatio,
    styleMode: input.styleMode,
    goal: input.goal,
    recommendedTemplate: {
      id: template.id,
      name: template.name,
      category: template.category,
      formula: template.formula,
      defaultSolidTheme: template.defaultSolidTheme,
      defaultTextStyle: template.defaultTextStyle,
    },
    guardrailsApplied: {
      claimsToAvoid: input.claimsToAvoid ?? null,
      assetRule:
        'Ground product reveal slides in your real product photos or screen captures rather than synthetic product fakes.',
    },
    variants,
    viralsnapHandoff: {
      studioUrl,
      featureGuideUrl: VIRALSNAP_LINKS.slideshowFeature,
      recommendedAssetsToUpload: [
        '2–4 real daylight product photos or clean app screenshots',
        '1 close-up detail or texture/UI shot for proof slides',
      ],
      suggestedNextStep:
        'Open studioUrl in ViralSnap to turn these 3 angles into editable slideshows and export watermark-free 9:16 or 4:5 PNG ZIPs.',
    },
  };
}
