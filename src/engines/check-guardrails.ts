import { VIRALSNAP_LINKS } from '../data/studio-catalog.js';
import type { CheckCreativeGuardrailsInput } from '../schemas/tool-schemas.js';

export interface GuardrailFinding {
  category:
    | 'exaggerated_or_guaranteed_claim'
    | 'copycat_or_infringement_risk'
    | 'ai_cliche_or_hard_sell'
    | 'custom_forbidden_claim'
    | 'readability_or_platform_format';
  severity: 'high' | 'medium' | 'low';
  matchedText: string;
  reason: string;
  suggestion: string;
}

const GUARANTEED_CLAIM_RULES: ReadonlyArray<{ pattern: RegExp; reason: string; suggestion: string }> = [
  {
    pattern: /\bguaranteed\s+(viral|virality|views|sales|roas|revenue|results|conversions?)\b/gi,
    reason: 'Guaranteeing viral views, ROAS, or sales violates platform ad policies and product truth guardrails.',
    suggestion: 'Frame around observable testing speed, creative structure, or verifiable customer workflow instead.',
  },
  {
    pattern: /\b(10x\s+overnight|instant\s+miracle|100%\s+(cure|effective|guaranteed)|effortless\s+ai\s+magic)\b/gi,
    reason: 'Absolute or miracle-style claims hurt brand credibility and trigger compliance flags.',
    suggestion: 'Describe a specific, realistic mechanism or real user scenario you can demonstrate on screen.',
  },
  {
    pattern: /(保证爆款|百分百有效|100%有效|一夜暴富|根治|包治百病|稳赚不赔)/g,
    reason: '包含绝对化或保证收益/功效类违禁宣称，容易触发平台限流或广告拒审。',
    suggestion: '改为客观描述产品原理、实测过程或真实使用场景。',
  },
];

const COPYCAT_RISK_RULES: ReadonlyArray<{ pattern: RegExp; reason: string; suggestion: string }> = [
  {
    pattern: /\b(steal\s+(this|their|winning)|clone\s+(this|any|winning)\s+(ad|reel|video)|copy\s+winning\s+ad)\b/gi,
    reason: 'Copycat language implies lifting someone else’s creative rather than original adaptation.',
    suggestion: 'Use "adapt", "reinterpret", or "preserve the mechanism" while filming original product footage.',
  },
  {
    pattern: /(直接搬运|原样抄袭|一键复制爆款视频)/g,
    reason: '搬运/抄袭类措辞存在版权与平台重复内容风险。',
    suggestion: '强调“拆解底层结构，用自己的真实产品素材原创改编”。',
  },
];

const AI_CLICHE_RULES: ReadonlyArray<{ pattern: RegExp; reason: string; suggestion: string }> = [
  {
    pattern: /\b(game[- ]?changer|elevate\s+your|unlock\s+your|revolutionize|shop\s+now!?|don'?t\s+miss\s+out|in\s+today'?s\s+fast[- ]paced\s+world)\b/gi,
    reason: 'Overused AI ad-speak triggers immediate scroll-past on organic TikTok and Instagram Reels.',
    suggestion: 'Rewrite in plain spoken creator language naming one concrete product detail.',
  },
  {
    pattern: /(颠覆行业|终极神器|不容错过|立即抢购|开启你的.+之旅)/g,
    reason: '硬广或 AI 套话味过重，缺乏真实创作者口吻。',
    suggestion: '改用日常口语表达具体痛点与真实体验细节。',
  },
];

function collectRegexMatches(
  text: string,
  pattern: RegExp
): string[] {
  const matches = text.match(pattern) ?? [];
  return [...new Set(matches.map((m) => m.trim()))];
}

export function runCheckCreativeGuardrails(input: CheckCreativeGuardrailsInput) {
  const findings: GuardrailFinding[] = [];

  // 1. Exaggerated / guaranteed claims
  for (const rule of GUARANTEED_CLAIM_RULES) {
    for (const match of collectRegexMatches(input.content, rule.pattern)) {
      findings.push({
        category: 'exaggerated_or_guaranteed_claim',
        severity: 'high',
        matchedText: match,
        reason: rule.reason,
        suggestion: rule.suggestion,
      });
    }
  }

  // 2. Copycat / infringement phrasing
  for (const rule of COPYCAT_RISK_RULES) {
    for (const match of collectRegexMatches(input.content, rule.pattern)) {
      findings.push({
        category: 'copycat_or_infringement_risk',
        severity: 'high',
        matchedText: match,
        reason: rule.reason,
        suggestion: rule.suggestion,
      });
    }
  }

  // 3. AI clichés & hard-sell ad-speak
  for (const rule of AI_CLICHE_RULES) {
    for (const match of collectRegexMatches(input.content, rule.pattern)) {
      findings.push({
        category: 'ai_cliche_or_hard_sell',
        severity: input.strictness === 'strict' ? 'high' : 'medium',
        matchedText: match,
        reason: rule.reason,
        suggestion: rule.suggestion,
      });
    }
  }

  // 4. Custom brand claimsToAvoid
  const lowerContent = input.content.toLowerCase();
  for (const forbidden of input.claimsToAvoid) {
    const normalized = forbidden.trim();
    if (!normalized) continue;
    if (lowerContent.includes(normalized.toLowerCase())) {
      findings.push({
        category: 'custom_forbidden_claim',
        severity: 'high',
        matchedText: normalized,
        reason: `Violates brand-defined claimsToAvoid rule ("${normalized}").`,
        suggestion: `Remove or rephrase "${normalized}" using verified product facts only.`,
      });
    }
  }

  // 5. Readability & platform formatting checks
  const hashtags = input.content.match(/#[\w\u4e00-\u9fff]+/g) ?? [];
  if (hashtags.length > 8) {
    findings.push({
      category: 'readability_or_platform_format',
      severity: 'low',
      matchedText: `${hashtags.length} hashtags`,
      reason: 'Hashtag stuffing (>8 tags) can dilute topic signaling on TikTok and Instagram.',
      suggestion: 'Trim to 3–5 specific niche and product hashtags.',
    });
  }

  const lines = input.content
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const firstLine = lines[0] ?? input.content;
  const firstLineWords = firstLine.split(/\s+/).filter(Boolean).length;
  if (
    (input.format === 'slideshow' || input.format === 'hook-demo') &&
    (firstLineWords > 18 || firstLine.length > 120)
  ) {
    findings.push({
      category: 'readability_or_platform_format',
      severity: 'medium',
      matchedText: firstLine.slice(0, 80) + (firstLine.length > 80 ? '…' : ''),
      reason: `Opening line is too dense for a ${input.format} vertical overlay (${firstLineWords} words / ${firstLine.length} chars).`,
      suggestion: 'Keep the opening overlay to 5–12 words so viewers grasp it in under 2 seconds.',
    });
  }

  const allCapsTokens = input.content.match(/\b[A-Z]{5,}\b/g) ?? [];
  if (allCapsTokens.length >= 3) {
    findings.push({
      category: 'readability_or_platform_format',
      severity: 'low',
      matchedText: allCapsTokens.slice(0, 4).join(', '),
      reason: 'Excessive ALL-CAPS shouting reads like spammy ad copy.',
      suggestion: 'Use natural sentence case and emphasize at most one keyword.',
    });
  }

  // Score calculation
  let score = 100;
  for (const finding of findings) {
    if (finding.severity === 'high') score -= 28;
    else if (finding.severity === 'medium') score -= 14;
    else score -= 6;
  }
  const readinessScore = Math.max(0, Math.min(100, score));

  const highCount = findings.filter((f) => f.severity === 'high').length;
  const mediumCount = findings.filter((f) => f.severity === 'medium').length;
  const verdict: 'pass' | 'needs_revision' | 'blocked' =
    highCount > 0 ? 'blocked' : mediumCount > 0 ? 'needs_revision' : 'pass';

  return {
    verdict,
    readinessScore,
    format: input.format,
    platform: input.platform,
    strictness: input.strictness,
    summary: {
      totalFindings: findings.length,
      highSeverity: highCount,
      mediumSeverity: mediumCount,
      lowSeverity: findings.length - highCount - mediumCount,
    },
    findings,
    reminder:
      'Automated guardrail checks catch common compliance and tone risks, but every creative should still receive final human product-truth review before publishing.',
    viralsnapHandoff: {
      analyzeUrl: VIRALSNAP_LINKS.analyze,
      studioHomeUrl: VIRALSNAP_LINKS.home,
    },
  };
}
