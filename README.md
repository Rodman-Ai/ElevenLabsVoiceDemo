# Nova: a voice AI you talk to, with sound built in

A minimal app where you talk to an AI out loud, plus a framework for giving it
a finished voice, sound and look using the **ElevenCreative MCP** in the same
session you build in.

Two ElevenLabs pieces, two jobs:

| Layer | What it does | When it runs |
| --- | --- | --- |
| **ElevenLabs Agents** (`@elevenlabs/react`) | The live conversation: your mic in, AI voice out, low latency over WebRTC | Runtime, in the browser |
| **ElevenCreative MCP** | Generates the product's assets: intro voice line, UI sounds, ambient music, avatar and background images. Each result is an editable Flow | Build time, inside your AI assistant |

The app ships with **deliberately bad placeholders** (square-wave beeps, a flat
drone, a grey "AI" circle) for every creative slot. Generating the real assets
and dropping them into `public/creative/` swaps them in automatically. That
before/after is the story: *the product can look and sound finished in the
session where you built it.*

## Quick start

```bash
npm install
cp .env.example .env.local   # then paste your public Agent ID
npm run dev
```

See [docs/AGENT_SETUP.md](docs/AGENT_SETUP.md) to create the agent (no API key
needed in the app).

## Making it sound finished

1. Paste [docs/CHATGPT_HANDOFF.md](docs/CHATGPT_HANDOFF.md) into ChatGPT (prompt-by-prompt version: [docs/ELEVENCREATIVE_PROMPTS.md](docs/ELEVENCREATIVE_PROMPTS.md)).
2. Run each prompt through the ElevenCreative MCP in your assistant.
3. Save each file to the path listed (download links expire after about two hours).
4. Paste the Flow link into `flowUrl` in `src/creative/manifest.ts`.
5. `npm run check:assets` until it reports 8/8.

## Project layout

```
src/
  App.tsx                    conversation wiring, sound cues, music ducking
  creative/manifest.ts       every creative slot: path, role, MCP prompt, Flow link
  creative/useCreativeAssets detects real file vs placeholder per slot
  audio/soundBank.ts         plays real assets or synthetic placeholder tones
  components/VoiceOrb.tsx    orb that pulses with input/output volume
  components/Transcript.tsx  live transcript
  components/AssetPanel.tsx  dev-only "Assets n/8" checklist
public/creative/             drop generated files here (voice, sfx, music, images)
scripts/check-assets.mjs     CLI report of placeholder slots
docs/                        agent setup, MCP prompts, recording plan
```

## URL flags (handy for filming)

| Flag | Effect |
| --- | --- |
| `?placeholders=1` | Force every slot back to its placeholder: the "before" shot |
| `?clean=1` | Hide the dev asset panel |

Space bar toggles the conversation.

## Extending

- **New slot:** add an entry to `SLOTS` in `manifest.ts`, add its prompt to the
  prompts doc, use it via `SoundBank.play()` or `SLOTS.x.path`.
- **Client tools:** let the agent trigger app behaviour (play a sting, change
  the background) with `useConversationClientTool` from `@elevenlabs/react`.
- **Private agent:** add a tiny server endpoint that exchanges your API key for
  a conversation token, and call `startSession({ conversationToken })`. Keep
  the key server-side and off screen.
