# ViralSnap MCP Server (`viralsnap-mcp`)

[![npm version](https://img.shields.io/npm/v/viralsnap-mcp)](https://www.npmjs.com/package/viralsnap-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-058E5B.svg)](./LICENSE)
[![Official MCP Registry](https://img.shields.io/badge/MCP%20Registry-io.github.getviralsnap%2Fviralsnap--mcp-111211)](https://registry.modelcontextprotocol.io)
[![Listed on mcpservers.org](https://mcpservers.org/badge.svg)](https://mcpservers.org/servers/getviralsnap/viralsnap-mcp)

<a href="https://glama.ai/mcp/servers/getviralsnap/viralsnap-mcp">
  <img width="380" height="200" src="https://glama.ai/mcp/servers/getviralsnap/viralsnap-mcp/badge" alt="ViralSnap MCP server" />
</a>

A **100% local-first** Model Context Protocol (MCP) server for [ViralSnap](https://getviralsnap.com) ([Interactive MCP Guide →](https://getviralsnap.com/mcp)) — the editorial AI short-form creative studio for DTC e-commerce brands, TikTok Shop sellers, indie app founders, and short-form creators.

Audit opening hooks against ViralSnap’s [10-Family Hook Taxonomy](https://getviralsnap.com/resources/instagram-reel-hook-taxonomy), plan 3-angle [TikTok & Instagram slideshows](https://getviralsnap.com/features/tiktok-slideshow-generator), structure 3–5 A/B [Hook + Demo short-form video](https://getviralsnap.com/features/hook-demo-video-maker) batches, and run pre-publish creative compliance checks directly inside Claude, Grok Build, Codex, or any MCP-compatible client — with **zero API keys, zero login, zero telemetry, and zero external network calls**.

---

## Why Local-First?

- **Zero credentials required**: Runs completely offline over `stdio`. No ViralSnap account, API key, or environment variables needed.
- **Privacy by design**: Your product briefs, draft scripts, and compliance rules never leave your machine.
- **Read-only & deterministic**: All 4 tools declare `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, and `openWorldHint: false`.
- **Direct Studio handoff**: When you are ready to turn a plan into watermark-free PNG slideshows or 1080p Hook + Demo MP4s using your real product photos and clips, each tool provides a pre-filled handoff link to [getviralsnap.com](https://getviralsnap.com).

---

## Tools, Prompts & Resources

### Tools (4)

| Tool | What It Does | Annotations |
|---|---|---|
| `audit_hook` | Classifies a TikTok, Instagram Reel, or slideshow opening hook into ViralSnap’s 10 Hook Families, checks mobile 3-second readability and specificity, and suggests 3 cross-family A/B rewrite angles. | `readOnly` · `idempotent` · `offline` |
| `plan_slideshow` | Turns real product facts into 3 distinct TikTok Photo Mode / Instagram Carousel angles (Curiosity Gap, Contrarian Proof, Story POV) matched to ViralSnap’s curated templates and real product photo slots. | `readOnly` · `idempotent` · `offline` |
| `plan_hook_demo_video` | Plans 3–5 A/B test Hook + Demo video variants pairing ViralSnap 3-second visual hooks with 1–5 real product demo clips, synced captions, AI voiceover/BGM recommendations, and a 4-beat UGC voiceover structure. | `readOnly` · `idempotent` · `offline` |
| `check_creative_guardrails` | Audits draft hooks, slide copy, scripts, or captions for guaranteed-outcome claims, copycat risk phrasing, synthetic AI clichés, brand-specific `claimsToAvoid`, and vertical readability issues. | `readOnly` · `idempotent` · `offline` |

### Prompts (2)

- `product-to-shortform-pack` — End-to-end workflow chaining `plan_slideshow`, `plan_hook_demo_video`, and `check_creative_guardrails` for one product brief.
- `pre-publish-hook-audit` — Pre-publish quality and compliance review chaining `audit_hook` and `check_creative_guardrails`.

### Resources (1)

- `viralsnap://taxonomy/hook-families` — Machine-readable JSON reference of ViralSnap’s [10-Family Hook Taxonomy](https://getviralsnap.com/resources/instagram-reel-hook-taxonomy) and 6 secondary tag dimensions.

---

## Quick Start & Client Configuration

Requires **Node.js >= 20**. Full interactive setup guide at [https://getviralsnap.com/mcp](https://getviralsnap.com/mcp).

### Claude Desktop

Add to your `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "viralsnap": {
      "command": "npx",
      "args": ["-y", "viralsnap-mcp"]
    }
  }
}
```

### Claude Code

```bash
claude mcp add viralsnap -- npx -y viralsnap-mcp
```

### OpenAI Codex CLI

Add to `~/.codex/config.toml`:

```toml
[mcp_servers.viralsnap]
command = "npx"
args = ["-y", "viralsnap-mcp"]
```

### Grok Build

Add to your project or global `mcp.json`:

```json
{
  "mcpServers": {
    "viralsnap": {
      "command": "npx",
      "args": ["-y", "viralsnap-mcp"]
    }
  }
}
```

---

## Example Prompts to Try

- *"Audit this TikTok hook using ViralSnap: `Stop spending $11 every morning before work` for my cold-brew concentrate."*
- *"Plan 3 TikTok slideshow angles for my barrier repair serum (key benefits: fragrance-free, absorbs in 15 seconds, 3 ceramides; avoid medical cure claims)."*
- *"Design a 3-variant Hook + Demo video batch for my habit-tracking iOS app with 3 screen-recording clips and AI voiceover."*
- *"Check this Reels script with ViralSnap creative guardrails before we film."*

---

## Local Development & Verification

```bash
npm install
npm run typecheck
npm run build
npm test
npm audit
```

### Docker

```bash
docker build -t viralsnap-mcp .
docker run --rm -i viralsnap-mcp
```

---

## Links & Support

- **ViralSnap MCP Guide**: [https://getviralsnap.com/mcp](https://getviralsnap.com/mcp)
- **ViralSnap Studio**: [https://getviralsnap.com](https://getviralsnap.com)
- **TikTok Slideshow Generator**: [https://getviralsnap.com/features/tiktok-slideshow-generator](https://getviralsnap.com/features/tiktok-slideshow-generator)
- **Hook + Demo Video Maker**: [https://getviralsnap.com/features/hook-demo-video-maker](https://getviralsnap.com/features/hook-demo-video-maker)
- **10-Family Hook Taxonomy Guide**: [https://getviralsnap.com/resources/instagram-reel-hook-taxonomy](https://getviralsnap.com/resources/instagram-reel-hook-taxonomy)
- **Instagram Reel Analyzer**: [https://getviralsnap.com/analyze](https://getviralsnap.com/analyze)
- **Glama Listing**: [https://glama.ai/mcp/servers/getviralsnap/viralsnap-mcp](https://glama.ai/mcp/servers/getviralsnap/viralsnap-mcp)
- **MCPServers.org Listing**: [https://mcpservers.org/servers/getviralsnap/viralsnap-mcp](https://mcpservers.org/servers/getviralsnap/viralsnap-mcp)
- **Support**: support@getviralsnap.com

## License

MIT © [Mirrorstate Labs, Inc.](https://getviralsnap.com)
