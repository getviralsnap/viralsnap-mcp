import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { createServer } from '../src/server.js';

const EXPECTED_TOOLS = [
  'audit_hook',
  'plan_slideshow',
  'plan_hook_demo_video',
  'check_creative_guardrails',
] as const;

describe('viralsnap-mcp end-to-end protocol tests', () => {
  let client: Client;
  let cleanup: () => Promise<void>;

  beforeAll(async () => {
    const server = createServer();
    const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();

    client = new Client(
      { name: 'viralsnap-mcp-test-client', version: '1.0.0' },
      { capabilities: {} }
    );

    await Promise.all([
      server.connect(serverTransport),
      client.connect(clientTransport),
    ]);

    cleanup = async () => {
      await client.close();
      await server.close();
    };
  });

  afterAll(async () => {
    if (cleanup) {
      await cleanup();
    }
  });

  describe('(a) Discovery: tools, inputSchema, descriptions, and all 4 boolean annotations', () => {
    it('exposes all 4 tools with complete inputSchema, descriptions, and explicit annotations', async () => {
      const { tools } = await client.listTools();
      const toolNames = tools.map((t) => t.name);

      expect(toolNames).toEqual(EXPECTED_TOOLS);

      for (const tool of tools) {
        expect(typeof tool.description).toBe('string');
        expect((tool.description ?? '').trim().length).toBeGreaterThan(20);

        // Explicit JSON Schema generated from Zod v4 inputSchema
        expect(tool.inputSchema).toBeDefined();
        expect(tool.inputSchema.type).toBe('object');
        const properties = tool.inputSchema.properties as Record<
          string,
          { description?: string }
        >;
        expect(properties).toBeDefined();
        expect(Object.keys(properties).length).toBeGreaterThan(0);

        for (const [fieldName, fieldSchema] of Object.entries(properties)) {
          expect(
            typeof fieldSchema.description === 'string' &&
              fieldSchema.description.trim().length > 5,
            `Field "${fieldName}" on tool "${tool.name}" must have a meaningful description`
          ).toBe(true);
        }

        // All 4 MCP Tool Annotations + title must be explicitly present
        expect(tool.annotations).toBeDefined();
        expect(typeof tool.annotations?.title).toBe('string');
        expect((tool.annotations?.title ?? '').trim().length).toBeGreaterThan(0);
        expect(tool.annotations?.readOnlyHint).toBe(true);
        expect(tool.annotations?.destructiveHint).toBe(false);
        expect(tool.annotations?.idempotentHint).toBe(true);
        expect(tool.annotations?.openWorldHint).toBe(false);
      }
    });

    it('exposes 2 prompts and 1 taxonomy resource', async () => {
      const { prompts } = await client.listPrompts();
      expect(prompts.map((p) => p.name)).toEqual([
        'product-to-shortform-pack',
        'pre-publish-hook-audit',
      ]);

      const { resources } = await client.listResources();
      expect(resources.map((r) => r.uri)).toEqual([
        'viralsnap://taxonomy/hook-families',
      ]);
    });
  });

  describe('(b) Valid calls: every tool, prompt, and resource returns valid structured output', () => {
    it('calls audit_hook and classifies hook family + returns 3 A/B rewrite directions', async () => {
      const result = await client.callTool({
        name: 'audit_hook',
        arguments: {
          hookText: 'Stop spending $11 every morning before work',
          format: 'slideshow',
          productContext: 'Cold-brew concentrate bottle for busy commuters',
          language: 'en',
        },
      });

      expect(result.isError).not.toBe(true);
      const textItem = (result.content as Array<{ type: string; text: string }>)[0];
      expect(textItem?.type).toBe('text');

      const data = JSON.parse(textItem.text);
      expect(data.classification.primaryFamily.id).toBe('contrarian_reframe');
      expect(data.abRewriteDirections).toHaveLength(3);
      expect(data.viralsnapHandoff.taxonomyGuideUrl).toBe(
        'https://getviralsnap.com/resources/instagram-reel-hook-taxonomy'
      );
      expect(data.viralsnapHandoff.studioUrl).toContain(
        'https://getviralsnap.com/app/create?format=slideshow'
      );
    });

    it('calls plan_slideshow and returns 3 distinct carousel variants + Studio handoff link', async () => {
      const result = await client.callTool({
        name: 'plan_slideshow',
        arguments: {
          productName: 'Barrier Dew Serum',
          productDescription:
            'Lightweight fragrance-free daily ceramide serum that absorbs in 15 seconds without pilling under sunscreen.',
          keyBenefits: [
            'Absorbs in 15 seconds with zero sticky residue',
            'Fragrance-free formula safe for sensitive skin',
            'Layers smoothly under SPF and makeup',
          ],
          painPoints: ['Heavy serums that pill under sunscreen'],
          goal: 'Drive Product Sales',
          aspectRatio: '9:16',
          styleMode: 'editorial',
          claimsToAvoid: 'cures eczema',
        },
      });

      expect(result.isError).not.toBe(true);
      const textItem = (result.content as Array<{ type: string; text: string }>)[0];
      const data = JSON.parse(textItem.text);

      expect(data.variants).toHaveLength(3);
      expect(data.variants.map((v: { angleLabel: string }) => v.angleLabel)).toEqual([
        'Curiosity Gap',
        'Contrarian Proof',
        'Story POV',
      ]);
      expect(data.viralsnapHandoff.studioUrl).toContain(
        'https://getviralsnap.com/app/create?format=slideshow'
      );
      expect(data.viralsnapHandoff.featureGuideUrl).toBe(
        'https://getviralsnap.com/features/tiktok-slideshow-generator'
      );
    });

    it('calls plan_hook_demo_video and returns requested A/B variants and demo clip beats', async () => {
      const result = await client.callTool({
        name: 'plan_hook_demo_video',
        arguments: {
          productName: 'FocusBlock App',
          productDescription:
            'One-tap iOS focus timer that blocks distracting social feeds during 45-minute deep work sprints.',
          niche: 'Apps / Productivity',
          demoClipCount: 4,
          variantCount: 4,
          audioMode: 'voiceover',
        },
      });

      expect(result.isError).not.toBe(true);
      const textItem = (result.content as Array<{ type: string; text: string }>)[0];
      const data = JSON.parse(textItem.text);

      expect(data.variants).toHaveLength(4);
      expect(data.variants[0].demoClips).toHaveLength(4);
      expect(data.audioPlan.recommendedVoice.id).toBe('michael');
      expect(data.audioPlan.recommendedAutoDuckedBgm.id).toBe('tech-minimal');
      expect(data.viralsnapHandoff.studioUrl).toContain(
        'https://getviralsnap.com/app/create?format=hook-demo'
      );
    });

    it('calls check_creative_guardrails and flags exaggerated claims, clichés, and custom forbidden terms', async () => {
      const riskyResult = await client.callTool({
        name: 'check_creative_guardrails',
        arguments: {
          content:
            'This game-changer serum gives guaranteed viral results and cures acne overnight! Shop Now!',
          format: 'reel_script',
          platform: 'both',
          claimsToAvoid: ['cures acne'],
          strictness: 'strict',
        },
      });

      expect(riskyResult.isError).not.toBe(true);
      const riskyText = (riskyResult.content as Array<{ type: string; text: string }>)[0];
      const riskyData = JSON.parse(riskyText.text);

      expect(riskyData.verdict).toBe('blocked');
      expect(riskyData.summary.highSeverity).toBeGreaterThanOrEqual(3);
      expect(riskyData.readinessScore).toBeLessThan(50);

      const cleanResult = await client.callTool({
        name: 'check_creative_guardrails',
        arguments: {
          content:
            'Watch how this lightweight ceramide serum absorbs in 15 seconds with zero pilling under daily sunscreen.',
          format: 'hook-demo',
          platform: 'tiktok',
        },
      });

      expect(cleanResult.isError).not.toBe(true);
      const cleanText = (cleanResult.content as Array<{ type: string; text: string }>)[0];
      const cleanData = JSON.parse(cleanText.text);

      expect(cleanData.verdict).toBe('pass');
      expect(cleanData.readinessScore).toBe(100);
    });

    it('renders prompts and reads the 10-family hook taxonomy resource', async () => {
      const prompt1 = await client.getPrompt({
        name: 'product-to-shortform-pack',
        arguments: {
          productName: 'Barrier Dew Serum',
          productBrief: 'Fragrance-free ceramide serum for sensitive skin that absorbs in 15s.',
        },
      });
      expect(prompt1.messages.length).toBeGreaterThan(0);

      const prompt2 = await client.getPrompt({
        name: 'pre-publish-hook-audit',
        arguments: {
          hookText: 'Stop buying heavy creams that pill under SPF',
          draftBody: 'Here is why lightweight ceramides layer cleanly in 15 seconds.',
        },
      });
      expect(prompt2.messages.length).toBeGreaterThan(0);

      const resource = await client.readResource({
        uri: 'viralsnap://taxonomy/hook-families',
      });
      expect(resource.contents).toHaveLength(1);
      const firstContent = resource.contents[0];
      expect('text' in firstContent).toBe(true);
      const parsed = JSON.parse('text' in firstContent ? firstContent.text : '{}');
      expect(parsed.totalFamilies).toBe(10);
      expect(parsed.families).toHaveLength(10);
    });
  });

  describe('(c) Invalid inputs are rejected with isError: true', () => {
    it('rejects invalid input for audit_hook', async () => {
      const result = await client.callTool({
        name: 'audit_hook',
        arguments: {
          hookText: 'Hi', // below min(3)
          format: 'invalid-format',
        },
      });
      expect(result.isError).toBe(true);
    });

    it('rejects invalid input for plan_slideshow', async () => {
      const result = await client.callTool({
        name: 'plan_slideshow',
        arguments: {
          productName: '',
          productDescription: 'short',
          keyBenefits: [],
        },
      });
      expect(result.isError).toBe(true);
    });

    it('rejects invalid input for plan_hook_demo_video', async () => {
      const result = await client.callTool({
        name: 'plan_hook_demo_video',
        arguments: {
          productName: 'Test Product',
          productDescription: 'Valid description over ten characters long.',
          demoClipCount: 99, // exceeds max(5)
          variantCount: 1, // below min(3)
        },
      });
      expect(result.isError).toBe(true);
    });

    it('rejects invalid input for check_creative_guardrails', async () => {
      const result = await client.callTool({
        name: 'check_creative_guardrails',
        arguments: {
          content: 'abc', // below min(5)
          strictness: 'ultra-strict',
        },
      });
      expect(result.isError).toBe(true);
    });
  });
});
