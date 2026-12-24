import {
  BACKGROUND_MUSIC_TRACKS,
  PREBUILT_HOOK_CLIPS,
  VIRALSNAP_LINKS,
  VOICEOVER_PERSONAS,
  buildHookDemoStudioUrl,
  type HookDemoNiche,
} from '../data/studio-catalog.js';
import type { PlanHookDemoVideoInput } from '../schemas/tool-schemas.js';

const ANGLE_TEMPLATES = [
  {
    angleLabel: 'Contrarian Reframe',
    hookFamily: '05 · Contrarian Reframe',
    buildHook: (product: string) =>
      `Stop fixing this the slow way—watch ${product} in 10 seconds`,
    buildPainBeat: (desc: string) =>
      `Most setups waste time because they skip what actually works: ${desc.slice(0, 75)}.`,
  },
  {
    angleLabel: 'Problem Recognition',
    hookFamily: '01 · Problem / Pain Recognition',
    buildHook: (product: string) =>
      `If your current routine keeps letting you down, test ${product}`,
    buildPainBeat: (desc: string) =>
      `You know that frustrating moment when nothing sticks? Here is how we simplified it: ${desc.slice(0, 70)}.`,
  },
  {
    angleLabel: 'Story POV',
    hookFamily: '08 · Story / Situation Entry',
    buildHook: (product: string) =>
      `POV: You finally swapped your old routine for ${product}`,
    buildPainBeat: (desc: string) =>
      `I kept putting off switching until I actually saw it in action—${desc.slice(0, 70)}.`,
  },
  {
    angleLabel: 'Side-by-Side Proof',
    hookFamily: '04 · Demonstration / Proof-in-Action',
    buildHook: (product: string) =>
      `Watch ${product} live—no edits, just the real workflow`,
    buildPainBeat: (desc: string) =>
      `Instead of reading another promise, look closely at what happens here: ${desc.slice(0, 70)}.`,
  },
  {
    angleLabel: 'Skeptic Convert',
    hookFamily: '07 · Comparison / Choice',
    buildHook: (product: string) =>
      `I was skeptical about ${product} until I tested it myself`,
    buildPainBeat: (desc: string) =>
      `Honestly I expected another overhyped pick, but seeing ${desc.slice(0, 70)} changed my mind.`,
  },
] as const;

function recommendProductionKit(niche: HookDemoNiche) {
  const matchingHooks = PREBUILT_HOOK_CLIPS.filter((h) => h.niche === niche);
  const hookClip = matchingHooks[0] ?? PREBUILT_HOOK_CLIPS[2];

  const voiceMap: Record<HookDemoNiche, string> = {
    'Skincare / Beauty': 'sia',
    'Kitchen / Food': 'zara',
    'Ecommerce / Viral': 'chloe',
    'Apps / Productivity': 'michael',
    'Wellness / Routine': 'matilda',
  };

  const musicMap: Record<HookDemoNiche, string> = {
    'Skincare / Beauty': 'warm-lofi',
    'Kitchen / Food': 'warm-lofi',
    'Ecommerce / Viral': 'upbeat-pop',
    'Apps / Productivity': 'tech-minimal',
    'Wellness / Routine': 'clean-chill',
  };

  const voice =
    VOICEOVER_PERSONAS.find((v) => v.id === voiceMap[niche]) ??
    VOICEOVER_PERSONAS[0];
  const music =
    BACKGROUND_MUSIC_TRACKS.find((m) => m.id === musicMap[niche]) ??
    BACKGROUND_MUSIC_TRACKS[0];

  return { hookClip, voice, music };
}

function buildDemoClipBeats(
  productName: string,
  demoClipCount: number
): Array<{
  clipNumber: number;
  targetSeconds: string;
  shotRole: string;
  syncedCaptionDraft: string;
  filmingTip: string;
}> {
  const templates = [
    {
      shotRole: 'Context / Before State',
      caption: `Start with the everyday problem right in frame`,
      tip: 'Show the real pain or cluttered setup in 2–3 seconds with natural light.',
    },
    {
      shotRole: 'Product Reveal & Core Action',
      caption: `Bring in ${productName} and show the first motion`,
      tip: 'Hands moving or live screen recording—avoid static catalog shots.',
    },
    {
      shotRole: 'Mechanism Close-Up',
      caption: `Close-up proof of ${productName} doing the work`,
      tip: 'Tight framing on texture, hardware action, or the exact UI result.',
    },
    {
      shotRole: 'Before / After Contrast',
      caption: `Visible difference in real time, zero cuts`,
      tip: 'Keep camera steady so viewers immediately register the observable change.',
    },
    {
      shotRole: 'Calm Soft CTA Frame',
      caption: `Save this and test ${productName} when ready`,
      tip: 'Clean packaging or app screen hero shot for the final 2.5 seconds.',
    },
  ];

  const selected =
    demoClipCount === 1
      ? [templates[1]]
      : demoClipCount === 2
        ? [templates[1], templates[4]]
        : demoClipCount === 3
          ? [templates[0], templates[1], templates[4]]
          : demoClipCount === 4
            ? [templates[0], templates[1], templates[2], templates[4]]
            : templates;

  return selected.map((item, idx) => ({
    clipNumber: idx + 1,
    targetSeconds: `${(3.2 + idx * 3.0).toFixed(1)}s–${(3.2 + (idx + 1) * 3.0).toFixed(1)}s`,
    shotRole: item.shotRole,
    syncedCaptionDraft: item.caption,
    filmingTip: item.tip,
  }));
}

export function runPlanHookDemoVideo(input: PlanHookDemoVideoInput) {
  const { hookClip, voice, music } = recommendProductionKit(input.niche);
  const clipBeats = buildDemoClipBeats(input.productName, input.demoClipCount);
  const estimatedDurationSeconds = Number((3.2 + input.demoClipCount * 3.0).toFixed(1));

  const variants = ANGLE_TEMPLATES.slice(0, input.variantCount).map((tpl, idx) => {
    const hookText = tpl.buildHook(input.productName);
    const voiceoverScript = [
      hookText + '.',
      tpl.buildPainBeat(input.productDescription),
      `With ${input.productName}, you can see the real workflow right on screen without extra steps.`,
      `Save this clip if you want to try ${input.productName} on your next run.`,
    ].join(' ');

    return {
      variantNumber: idx + 1,
      angleLabel: tpl.angleLabel,
      hookFamily: tpl.hookFamily,
      opening3sHook: {
        recommendedPrebuiltClipId: hookClip.id,
        recommendedPrebuiltClipName: hookClip.name,
        mood: hookClip.mood,
        onScreenHookText: hookText,
      },
      demoClips: clipBeats,
      voiceoverBlueprint: {
        targetWordRange: '42–58 words (~15–19s spoken naturally)',
        beats: ['1. Scroll-Stopping Hook', '2. Relatable Pain', '3. Real Product Demo & Proof', '4. Soft Native CTA'],
        draftScript: voiceoverScript,
      },
    };
  });

  const audioPlan =
    input.audioMode === 'voiceover'
      ? {
          mode: 'voiceover',
          recommendedVoice: voice,
          recommendedAutoDuckedBgm: music,
          hookClipAudioMode: 'mute',
          note: 'Auto-duck royalty-free BGM under AI voiceover so spoken proof stays crisp.',
        }
      : input.audioMode === 'music'
        ? {
            mode: 'music',
            recommendedVoice: null,
            recommendedAutoDuckedBgm: music,
            hookClipAudioMode: 'mute',
            note: 'Let punchy synced captions carry the story over beat-matched royalty-free music.',
          }
        : {
            mode: 'original',
            recommendedVoice: null,
            recommendedAutoDuckedBgm: null,
            hookClipAudioMode: 'keep',
            note: 'Preserve natural ASMR or founder-spoken audio from your uploaded clips.',
          };

  const studioUrl = buildHookDemoStudioUrl({
    topic: `${input.productName} — ${input.niche} Hook + Demo`,
  });

  return {
    productName: input.productName,
    niche: input.niche,
    timelineSummary: {
      variantCount: input.variantCount,
      demoClipCount: input.demoClipCount,
      estimatedDurationSeconds,
      targetResolution: '1080x1920 (9:16 vertical MP4)',
    },
    audioPlan,
    guardrailsApplied: {
      claimsToAvoid: input.claimsToAvoid ?? null,
      pacingRule:
        'Keep every on-screen subtitle under 10 words so viewers can read it in under 2 seconds.',
    },
    variants,
    viralsnapHandoff: {
      studioUrl,
      featureGuideUrl: VIRALSNAP_LINKS.hookDemoFeature,
      recommendedAssetsToUpload: [
        `${input.demoClipCount} short vertical product demo clip(s) or screen recordings (3–6s each)`,
        'Optional: your own 3s reaction hook clip if not using ViralSnap prebuilt hooks',
      ],
      suggestedNextStep:
        'Open studioUrl in ViralSnap Hook + Demo Studio to pair a 3s visual hook with your real demo clips and batch-render watermark-free 1080p MP4 variants.',
    },
  };
}
