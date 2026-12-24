import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';

import {
  HOOK_FAMILIES,
  HOOK_TAXONOMY_URL,
  SECONDARY_TAG_DIMENSIONS,
} from './data/hook-taxonomy.js';
import { VIRALSNAP_LINKS } from './data/studio-catalog.js';
import { runAuditHook } from './engines/audit-hook.js';
import { runCheckCreativeGuardrails } from './engines/check-guardrails.js';
import { runPlanHookDemoVideo } from './engines/plan-hook-demo.js';
import { runPlanSlideshow } from './engines/plan-slideshow.js';
import {
  auditHookInputSchema,
  checkCreativeGuardrailsInputSchema,
  planHookDemoVideoInputSchema,
  planSlideshowInputSchema,
} from './schemas/tool-schemas.js';

export const SERVER_NAME = 'viralsnap-mcp';
export const SERVER_VERSION = '1.0.0';

function toJsonToolResponse(payload: unknown) {
  return {
    content: [
      {
        type: 'text' as const,
        text: JSON.stringify(payload, null, 2),
      },
    ],
  };
}

function toValidationErrorResponse(error: unknown) {
  const message =
    error instanceof z.ZodError
      ? error.issues.map((i) => `${i.path.join('.') || 'input'}: ${i.message}`).join('; ')
      : error instanceof Error
        ? error.message
        : 'Invalid input arguments.';

  return {
    isError: true,
    content: [
      {
        type: 'text' as const,
        text: JSON.stringify(
          {
            error: 'VALIDATION_ERROR',
            message,
          },
          null,
          2
        ),
      },
    ],
  };
}

export function createServer(): McpServer {
  const server = new McpServer(
    {
      name: SERVER_NAME,
      version: SERVER_VERSION,
    },
    {
      capabilities: {
        tools: {},
        prompts: {},
        resources: {},
      },
    }
  );

  // Tool 1: audit_hook
  server.registerTool(
    'audit_hook',
    {
      title: 'Audit Short-Form Hook',
      description:
        'Classify a TikTok, Instagram Reel, or slideshow opening hook against ViralSnap’s 10-Family Hook Taxonomy, audit mobile 3-second readability and specificity, and generate 3 cross-family A/B rewrite angles locally.',
      inputSchema: auditHookInputSchema,
      annotations: {
        title: 'Audit Short-Form Hook',
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      },
    },
    async (rawArgs) => {
      try {
        const parsed = auditHookInputSchema.parse(rawArgs);
        return toJsonToolResponse(runAuditHook(parsed));
      } catch (error) {
        return toValidationErrorResponse(error);
      }
    }
  );

  // Tool 2: plan_slideshow
  server.registerTool(
    'plan_slideshow',
    {
      title: 'Plan 3-Angle Slideshow Variants',
      description:
        'Generate 3 distinct TikTok Photo Mode / Instagram Carousel hook angles (Curiosity Gap, Contrarian Proof, Story POV) grounded in real product facts, aligned with ViralSnap curated templates and real product photo slots.',
      inputSchema: planSlideshowInputSchema,
      annotations: {
        title: 'Plan 3-Angle Slideshow Variants',
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      },
    },
    async (rawArgs) => {
      try {
        const parsed = planSlideshowInputSchema.parse(rawArgs);
        return toJsonToolResponse(runPlanSlideshow(parsed));
      } catch (error) {
        return toValidationErrorResponse(error);
      }
    }
  );

  // Tool 3: plan_hook_demo_video
  server.registerTool(
    'plan_hook_demo_video',
    {
      title: 'Plan Hook + Demo A/B Video Batch',
      description:
        'Plan a 3-to-5 variant 1080p Hook + Demo short-form video batch pairing ViralSnap 3-second visual hooks with 1–5 real product demo clips, synced captions, AI voiceover/BGM pairings, and 4-beat UGC voiceover structure.',
      inputSchema: planHookDemoVideoInputSchema,
      annotations: {
        title: 'Plan Hook + Demo A/B Video Batch',
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      },
    },
    async (rawArgs) => {
      try {
        const parsed = planHookDemoVideoInputSchema.parse(rawArgs);
        return toJsonToolResponse(runPlanHookDemoVideo(parsed));
      } catch (error) {
        return toValidationErrorResponse(error);
      }
    }
  );

  // Tool 4: check_creative_guardrails
  server.registerTool(
    'check_creative_guardrails',
    {
      title: 'Check Creative Guardrails & Compliance',
      description:
        'Run a local pre-publish audit on short-form hooks, slideshow copy, scripts, or captions to flag exaggerated claims, copycat risk phrasing, synthetic AI clichés, custom forbidden claims, and vertical readability issues.',
      inputSchema: checkCreativeGuardrailsInputSchema,
      annotations: {
        title: 'Check Creative Guardrails & Compliance',
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      },
    },
    async (rawArgs) => {
      try {
        const parsed = checkCreativeGuardrailsInputSchema.parse(rawArgs);
        return toJsonToolResponse(runCheckCreativeGuardrails(parsed));
      } catch (error) {
        return toValidationErrorResponse(error);
      }
    }
  );

  // Prompt 1: product-to-shortform-pack
  server.registerPrompt(
    'product-to-shortform-pack',
    {
      title: 'Product to Short-Form Creative Pack',
      description:
        'End-to-end local planning workflow that turns one real product brief into a 3-angle slideshow plan, a 3-variant Hook + Demo video batch, and a pre-publish compliance check.',
      argsSchema: {
        productName: z
          .string()
          .trim()
          .min(1)
          .max(120)
          .describe('Real product or brand name.'),
        productBrief: z
          .string()
          .trim()
          .min(10)
          .max(1000)
          .describe('Short factual description of the product, audience, and core benefits.'),
        claimsToAvoid: z
          .string()
          .trim()
          .max(500)
          .optional()
          .describe('Optional restricted claims to keep out of every draft.'),
      },
    },
    ({ productName, productBrief, claimsToAvoid }) => ({
      messages: [
        {
          role: 'user',
          content: {
            type: 'text',
            text: [
              `Build a complete ViralSnap short-form creative plan for "${productName}".`,
              `Product brief: ${productBrief}`,
              claimsToAvoid ? `Claims to avoid: ${claimsToAvoid}` : '',
              '',
              'Follow these exact steps using the viralsnap-mcp tools:',
              '1. Call `plan_slideshow` to create 3 distinct TikTok/Instagram carousel angles grounded in real product facts.',
              '2. Call `plan_hook_demo_video` to create a 3-variant Hook + Demo video batch with synced captions and 4-beat voiceover structure.',
              '3. Call `check_creative_guardrails` on the strongest opening hooks and voiceover drafts to verify zero exaggerated claims or AI clichés.',
              '4. Present the final creative pack cleanly along with the ViralSnap Studio handoff URLs so the user can render watermark-free assets with real photos and clips.',
            ]
              .filter(Boolean)
              .join('\n'),
          },
        },
      ],
    })
  );

  // Prompt 2: pre-publish-hook-audit
  server.registerPrompt(
    'pre-publish-hook-audit',
    {
      title: 'Pre-Publish Hook & Compliance Audit',
      description:
        'Audit an existing short-form hook and full draft script before filming or posting, checking 3-second thumb-stop clarity and compliance guardrails.',
      argsSchema: {
        hookText: z
          .string()
          .trim()
          .min(3)
          .max(300)
          .describe('Opening hook line or Slide 1 headline.'),
        draftBody: z
          .string()
          .trim()
          .min(10)
          .max(4000)
          .describe('Full slideshow copy, voiceover script, or caption draft.'),
      },
    },
    ({ hookText, draftBody }) => ({
      messages: [
        {
          role: 'user',
          content: {
            type: 'text',
            text: [
              'Run a pre-publish quality and compliance audit on this short-form creative draft:',
              `Opening hook: "${hookText}"`,
              `Draft body:\n${draftBody}`,
              '',
              'Steps:',
              '1. Call `audit_hook` on the opening hook to classify its ViralSnap Hook Family and test 3 stronger alternative angles.',
              '2. Call `check_creative_guardrails` on the combined hook + draft body to catch compliance risks, AI clichés, and vertical readability issues.',
              '3. Summarize what to keep, what to revise, and provide a clean revised version ready to produce in ViralSnap Studio.',
            ].join('\n'),
          },
        },
      ],
    })
  );

  // Resource 1: ViralSnap 10-Family Hook Taxonomy
  server.registerResource(
    'viralsnap-hook-taxonomy',
    'viralsnap://taxonomy/hook-families',
    {
      title: 'ViralSnap 10-Family Short-Form Hook Taxonomy',
      description:
        'Canonical ViralSnap 10-family vocabulary and 6 secondary tag dimensions for classifying TikTok and Instagram Reel hooks.',
      mimeType: 'application/json',
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: 'application/json',
          text: JSON.stringify(
            {
              source: HOOK_TAXONOMY_URL,
              studioHome: VIRALSNAP_LINKS.home,
              totalFamilies: HOOK_FAMILIES.length,
              families: HOOK_FAMILIES,
              secondaryTagDimensions: SECONDARY_TAG_DIMENSIONS,
            },
            null,
            2
          ),
        },
      ],
    })
  );

  return server;
}
