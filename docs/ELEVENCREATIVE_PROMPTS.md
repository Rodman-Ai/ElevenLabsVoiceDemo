# ElevenCreative MCP prompt playbook

Run these in your assistant with the ElevenCreative MCP connected (one OAuth
sign-in, no API keys, no server). Each result lands as a **Flow** you can keep
editing. These prompts mirror `src/creative/manifest.ts`; keep them in sync.

**Before you start**
- Generations use workspace credits. Do not retry a generation that is still running.
- Download links expire after about two hours. Save each file to its path right away.
- Copy each Flow link into the slot's `flowUrl` in `manifest.ts`.

## Opening prompt (sets the art direction once)

> I'm building a voice AI companion app called Nova. Dark UI, a glowing orb
> you tap to talk. The feel is calm, warm and a little futuristic. I need a
> full set of assets so nothing ships as a placeholder: one intro voice line,
> four UI sounds, one ambient music loop, an avatar and a background. Keep
> them consistent with each other. Let's go one at a time.

## Slots

| # | Slot | Save to | Prompt |
| - | ---- | ------- | ------ |
| 1 | welcome (voice) | `public/creative/voice/welcome.mp3` | Generate a short voiceover, warm and slightly playful, under 6 seconds: "Hey. I'm Nova. Tap the orb whenever you want to talk." |
| 2 | connect (sfx) | `public/creative/sfx/connect.mp3` | Generate a sound effect: a soft, rising two-note glass chime, futuristic but friendly, 0.8 seconds, clean tail, no reverb wash. |
| 3 | listening (sfx) | `public/creative/sfx/listening.mp3` | Generate a sound effect: a very subtle UI tick with a hint of air, 0.3 seconds, quiet enough to sit under speech. |
| 4 | disconnect (sfx) | `public/creative/sfx/disconnect.mp3` | Generate a sound effect: a gentle descending two-note chime that mirrors the connect chime, 0.8 seconds. |
| 5 | error (sfx) | `public/creative/sfx/error.mp3` | Generate a sound effect: a soft, low muted blip that signals a problem without sounding alarming, 0.4 seconds. |
| 6 | ambient (music) | `public/creative/music/ambient-loop.mp3` | Generate music: a 60 second seamless ambient loop, warm analog pads, slow evolving texture, no drums, no melody that competes with a voice, calm and modern. |
| 7 | avatar (image) | `public/creative/images/avatar.png` | Generate an image: a friendly abstract AI character made of soft glowing light, centered, circular composition, dark background, 1:1. |
| 8 | background (image) | `public/creative/images/background.jpg` | Generate an image: a dark, moody gradient landscape with subtle aurora light, lots of negative space in the center, 16:9. |

## Iterating on a Flow

Good follow-ups once a result exists:
- "Make the connect chime brighter and 20% shorter."
- "Same music loop, but add a very faint vinyl texture."
- "Regenerate the avatar with a cooler, more violet palette to match the background."

## Stretch ideas

- A short video loop for the splash screen from the avatar image.
- Alternate personas: a second voice line plus its own sound set, switched by a URL flag.
- A "thinking" sting the agent triggers through a client tool.

Voice cloning is not supported through the MCP. Use a voice from the library.
