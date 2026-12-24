import {
  HOOK_FAMILIES,
  HOOK_TAXONOMY_URL,
  type HookFamilyDefinition,
  type HookFamilyId,
} from '../data/hook-taxonomy.js';
import {
  VIRALSNAP_LINKS,
  buildHookDemoStudioUrl,
  buildSlideshowStudioUrl,
} from '../data/studio-catalog.js';
import type { AuditHookInput } from '../schemas/tool-schemas.js';

interface FamilySignalRule {
  id: HookFamilyId;
  patterns: RegExp[];
}

const FAMILY_SIGNAL_RULES: readonly FamilySignalRule[] = [
  {
    id: 'problem_pain_recognition',
    patterns: [
      /\b(tired of|struggling|frustrated|wasting|mistake|ruining|burning|broke|annoying|wrong|problem|pain|still spending)\b/i,
      /(还在|踩坑|浪费|困扰|受够|痛点|做错|亏钱|焦虑)/,
    ],
  },
  {
    id: 'curiosity_open_loop',
    patterns: [
      /\b(one thing|one setting|secret|nobody told|what happens|why most|signs|reasons|didn'?t know|hidden|missed|here'?s why)\b/i,
      /(没人告诉|秘密|竟然|为什么|个信号|个原因|忽略了|原来)/,
    ],
  },
  {
    id: 'outcome_transformation',
    patterns: [
      /\b(from .+ to|before and after|in \d+ (minutes|seconds|days|weeks)|transformed|doubled|fixed my|saved \d+|went from)\b/i,
      /(前后对比|从.+到|分钟搞定|天变化|直接提升|省下)/,
    ],
  },
  {
    id: 'demonstration_proof',
    patterns: [
      /\b(watch|look at|live test|real time|side by side|no cuts|unfiltered|on screen|here is how it works|testing)\b/i,
      /(实测|不剪辑|亲测|直接看|演示|开箱实测|一镜到底)/,
    ],
  },
  {
    id: 'contrarian_reframe',
    patterns: [
      /\b(stop |don'?t |never |unpopular|myth|actually|doesn'?t need|forget |quit )\b/i,
      /(别再|不要再|千万别|反常识|误区|其实不需要|停止)/,
    ],
  },
  {
    id: 'question_self_id',
    patterns: [
      /\?/,
      /^(are you|do you|have you|ever notice|can a|is your|why do you)\b/i,
      /(你是不是|你还在|有没有|为什么你|吗？|\？)/,
    ],
  },
  {
    id: 'comparison_choice',
    patterns: [
      /\b(vs\.?|versus|dupe|cheap vs|worth it|compared|better than|switch from|instead of)\b/i,
      /(对比|平替|值不值得|还是|换掉|区别)/,
    ],
  },
  {
    id: 'story_situation_entry',
    patterns: [
      /\b(pov:|i almost|we almost|last week|when i finally|storytime|confession|i used to|i spent)\b/i,
      /(POV|差点|上周|当我终于|说实话|曾经|一开始)/i,
    ],
  },
  {
    id: 'social_proof_authority',
    patterns: [
      /\b(customers|reviews|buyers|sold out|repeat buyers|founder|dermatologist|viral|people switched|everyone asks)\b/i,
      /(复购|真实评价|买家|好评|销量|口碑|大家都问)/,
    ],
  },
  {
    id: 'pattern_interrupt_surprise',
    patterns: [
      /\b(wait|hold on|pause|stop scrolling|hear me out|plot twist|shocked|didn'?t expect)\b/i,
      /(先别划走|等一下|停一下|反转|没想到|离谱)/,
    ],
  },
];

const AI_CLICHE_PATTERNS = [
  /\bgame[- ]?changer\b/i,
  /\belevate\b/i,
  /\bunlock\b/i,
  /\bjourney\b/i,
  /\brevolutionize\b/i,
  /\bshop now!?\b/i,
  /\bdon'?t miss out\b/i,
  /(颠覆行业|终极神器|立即抢购)/,
];

const GUARANTEED_CLAIM_PATTERNS = [
  /\bguaranteed (viral|views|roas|sales|results)\b/i,
  /\b10x overnight\b/i,
  /\b100% (cure|guaranteed|works)\b/i,
  /(保证爆款|百分百|必爆|一夜暴富|根治)/,
];

function estimateTokenLength(text: string): {
  wordCount: number;
  cjkCharCount: number;
  estimatedReadSeconds: number;
} {
  const cjkMatches = text.match(/[\u4e00-\u9fff]/g) ?? [];
  const nonCjk = text.replace(/[\u4e00-\u9fff]/g, ' ').trim();
  const wordCount = nonCjk ? nonCjk.split(/\s+/).filter(Boolean).length : 0;
  const cjkCharCount = cjkMatches.length;
  // ~3.5 English words/sec or ~6.5 Chinese chars/sec on vertical mobile screen
  const rawSeconds = wordCount / 3.5 + cjkCharCount / 6.5;
  return {
    wordCount,
    cjkCharCount,
    estimatedReadSeconds: Number(Math.max(0.5, rawSeconds).toFixed(1)),
  };
}

function detectSecondaryTags(
  hookText: string,
  format: AuditHookInput['format']
): Record<string, string[]> {
  const specificity: string[] = [];
  if (/\d+/.test(hookText)) specificity.push('number');
  if (/\b(sec|second|min|minute|day|week|month|morning|night)\b|秒|分钟|天|周|早上/i.test(hookText)) {
    specificity.push('timeframe');
  }
  if (/\b(founder|creator|brand|shopper|skin|app|desk|kitchen|routine)\b|卖家|博主|护肤|厨房/i.test(hookText)) {
    specificity.push('audience_or_context');
  }

  const tension: string[] = [];
  if (/\b(stop|don'?t|wrong|myth|never)\b|别再|误区|不要/i.test(hookText)) tension.push('disagreement');
  if (/\b(tired|waste|frustrat|burn|stuck|flat)\b|踩坑|浪费|受够/i.test(hookText)) tension.push('frustration');
  if (/\b(risk|cost|lose|miss|ruin)\b|亏|错过|毁/i.test(hookText)) tension.push('risk');
  if (/\b(save|fix|glow|faster|better|clear)\b|省下|变好|解决/i.test(hookText)) tension.push('desire');

  const infoState: string[] = [];
  if (/\b(watch|test|side by side)\b|实测|对比/i.test(hookText)) infoState.push('test');
  if (/\b(secret|one |why |signs|nobody)\b|秘密|为什么|信号/i.test(hookText)) infoState.push('reveal');
  if (/\b(pov|almost|confess|used to)\b|差点|说实话/i.test(hookText)) infoState.push('confession');

  return {
    specificity: specificity.length > 0 ? specificity : ['none_detected'],
    tension: tension.length > 0 ? tension : ['low_tension'],
    informationState: infoState.length > 0 ? infoState : ['statement'],
    format: [format],
  };
}

function getFamilyById(id: HookFamilyId): HookFamilyDefinition {
  return HOOK_FAMILIES.find((f) => f.id === id) ?? HOOK_FAMILIES[0];
}

function buildRewriteAngles(
  primaryId: HookFamilyId,
  productContext: string | undefined,
  language: 'en' | 'zh'
) {
  const subject =
    productContext?.trim().slice(0, 70) ||
    (language === 'zh' ? '你的核心产品与日常痛点' : 'your real product workflow');

  const candidateIds: HookFamilyId[] = [
    'contrarian_reframe',
    'demonstration_proof',
    'curiosity_open_loop',
    'problem_pain_recognition',
    'story_situation_entry',
  ].filter((id) => id !== primaryId) as HookFamilyId[];

  return candidateIds.slice(0, 3).map((id) => {
    const family = getFamilyById(id);
    const draft =
      language === 'zh'
        ? family.rewritePatternZh
            .replace('{topic}', subject)
            .replace('{pain}', `${subject}的常见痛点`)
            .replace('{mechanism}', '最关键的 1 个细节')
            .replace('{alternative}', '更贵的替代方案')
            .replace('{payoff}', '真实对比结果')
            .replace('{before}', '反复试错')
            .replace('{after}', '稳定出效果')
            .replace('{reframe}', '开场前 3 秒没有展示真实证据')
            .replace('{oldFriction}', '复杂低效的旧流程')
            .replace('{turningPoint}', '明显更省事的替代方式')
        : family.rewritePatternEn
            .replace('{topic}', subject)
            .replace('{pain}', `the usual friction with ${subject}`)
            .replace('{mechanism}', 'this one observable detail')
            .replace('{alternative}', 'another expensive workaround')
            .replace('{payoff}', 'the real side-by-side result')
            .replace('{before}', 'trial-and-error')
            .replace('{after}', 'a repeatable result')
            .replace('{reframe}', 'skipping visible proof in the first 3 seconds')
            .replace('{oldFriction}', 'the slow manual workflow')
            .replace('{turningPoint}', 'how fast this actually works');

    return {
      familyCode: family.code,
      familyId: family.id,
      familyTitle: family.title,
      whyTestThisAngle: family.coreInvitation,
      exampleDraft: draft,
    };
  });
}

export function runAuditHook(input: AuditHookInput) {
  const scores = FAMILY_SIGNAL_RULES.map((rule) => {
    let hits = 0;
    for (const pattern of rule.patterns) {
      if (pattern.test(input.hookText)) hits += 1;
    }
    return { id: rule.id, hits };
  }).sort((a, b) => b.hits - a.hits);

  const primaryId: HookFamilyId =
    scores[0] && scores[0].hits > 0 ? scores[0].id : 'curiosity_open_loop';
  const secondaryId: HookFamilyId | null =
    scores[1] && scores[1].hits > 0 ? scores[1].id : null;

  const primaryFamily = getFamilyById(primaryId);
  const secondaryFamily = secondaryId ? getFamilyById(secondaryId) : null;

  const readability = estimateTokenLength(input.hookText);
  const secondaryTags = detectSecondaryTags(input.hookText, input.format);

  const flags: Array<{ severity: 'high' | 'medium' | 'low'; issue: string; fix: string }> = [];

  if (readability.estimatedReadSeconds > 3.2) {
    flags.push({
      severity: 'medium',
      issue:
        input.language === 'zh'
          ? `开场文案预计阅读耗时约 ${readability.estimatedReadSeconds} 秒，超出手机竖屏 2–3 秒停滑窗口。`
          : `Estimated silent read time is ~${readability.estimatedReadSeconds}s, which is longer than the ideal 2–3s mobile thumb-stop window.`,
      fix:
        input.language === 'zh'
          ? '把开场压缩到 10–18 个字（英文 5–11 词），把解释细节放到第 2 页或第 2 个镜头。'
          : 'Trim the opening line to 5–11 words and move explanatory context to Slide 2 or Demo Clip 1.',
    });
  }

  if (secondaryTags.specificity[0] === 'none_detected') {
    flags.push({
      severity: 'low',
      issue:
        input.language === 'zh'
          ? '缺少具体锚点（数字、时间范围或明确场景/对象），容易显得泛泛而谈。'
          : 'No concrete specificity cue detected (number, timeframe, or concrete object/context).',
      fix:
        input.language === 'zh'
          ? '加入 1 个可验证的具体细节（例如具体耗时、步骤数或真实使用场景）。'
          : 'Add one verifiable detail such as a real timeframe, count, or recognizable everyday situation.',
    });
  }

  if (AI_CLICHE_PATTERNS.some((p) => p.test(input.hookText))) {
    flags.push({
      severity: 'medium',
      issue:
        input.language === 'zh'
          ? '包含高频 AI 套话或硬广味表达，容易触发观众划走。'
          : 'Contains overused AI ad clichés (e.g., "game-changer", "elevate", "unlock") that feel synthetic.',
      fix:
        input.language === 'zh'
          ? '改用自然口语和可观测的产品事实，像真实创作者跟朋友分享。'
          : 'Replace hype adjectives with plain creator language and an observable product fact.',
    });
  }

  if (GUARANTEED_CLAIM_PATTERNS.some((p) => p.test(input.hookText))) {
    flags.push({
      severity: 'high',
      issue:
        input.language === 'zh'
          ? '包含绝对化或“保证效果/爆款”类高风险宣称，可能触发平台审核限流。'
          : 'Contains absolute or guaranteed-outcome claims that risk platform compliance rejection.',
      fix:
        input.language === 'zh'
          ? '去掉绝对化保证，改为描述可验证的过程、实测对比或真实体验。'
          : 'Remove guaranteed promises and frame around an observable test, mechanism, or real workflow.',
    });
  }

  // Deterministic diagnostic score (clearly labeled as heuristic, never a virality guarantee)
  let score = 74;
  if (scores[0]?.hits > 0) score += 8;
  if (secondaryTags.specificity[0] !== 'none_detected') score += 7;
  if (secondaryTags.tension[0] !== 'low_tension') score += 6;
  if (readability.estimatedReadSeconds <= 2.6) score += 5;
  for (const flag of flags) {
    if (flag.severity === 'high') score -= 22;
    else if (flag.severity === 'medium') score -= 12;
    else score -= 6;
  }
  const thumbStopHeuristicScore = Math.max(20, Math.min(98, score));

  const studioUrl =
    input.format === 'slideshow'
      ? buildSlideshowStudioUrl({
          templateId: 'tpl-pain-listicle',
          topic: input.productContext || input.hookText,
        })
      : buildHookDemoStudioUrl({
          topic: input.productContext || input.hookText,
        });

  return {
    hookText: input.hookText,
    format: input.format,
    classification: {
      primaryFamily: {
        code: primaryFamily.code,
        id: primaryFamily.id,
        title: primaryFamily.title,
        coreInvitation: primaryFamily.coreInvitation,
        adaptationTip: primaryFamily.adaptationTip,
      },
      secondaryFamily: secondaryFamily
        ? {
            code: secondaryFamily.code,
            id: secondaryFamily.id,
            title: secondaryFamily.title,
          }
        : null,
      confidence: scores[0]?.hits >= 2 ? 'high' : scores[0]?.hits === 1 ? 'medium' : 'inferred',
      secondaryTags,
    },
    diagnostics: {
      thumbStopHeuristicScore,
      note: 'Heuristic readability and hook-structure score based on observable text signals, not a guarantee of views or performance.',
      ...readability,
      flags,
    },
    abRewriteDirections: buildRewriteAngles(
      primaryFamily.id,
      input.productContext,
      input.language
    ),
    viralsnapHandoff: {
      taxonomyGuideUrl: HOOK_TAXONOMY_URL,
      studioUrl,
      analyzeUrl: VIRALSNAP_LINKS.analyze,
      suggestedNextStep:
        'Test 3 distinct hook families against the same core product demo in ViralSnap Studio using your real product photos or clips.',
    },
  };
}
