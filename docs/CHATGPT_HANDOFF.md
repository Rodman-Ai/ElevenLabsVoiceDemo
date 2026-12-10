# ChatGPT handoff: generate Nova's assets with the ElevenCreative MCP

Paste everything below the line into ChatGPT with the ElevenCreative MCP
connected. It gives ChatGPT the full context and asks for all 8 assets.

---

I'm building a web app called **Nova**: a voice AI companion you talk to out
loud. The live conversation already works (it runs on an ElevenLabs Agent).
What's missing is the creative layer. Right now every sound and image is a
placeholder: square-wave beeps, a flat drone and a grey circle. I want to
replace all of them in this chat using the ElevenCreative MCP, so the product
looks and sounds finished.

## The product

- Dark, minimal UI. One big glowing orb in the center that you tap to talk.
  The orb pulses with the voice volume. A live transcript sits below it.
- Flow: a splash screen plays a short spoken intro. You tap the orb, a connect
  chime plays, ambient music fades in, and you talk to Nova. The music ducks
  under Nova's voice automatically. A small tick plays when it's your turn.
  Ending the call plays a closing chime.
- Feel: calm, warm, a little futuristic. Premium but friendly, never cold or sci-fi harsh.
- Palette: near-black backgrounds (#07070c), deep violet (#3b2f8f), and a soft
  lavender accent (#8b7bff).

## What I need (8 assets)

Please generate them one at a time, in this order, keeping them consistent
with each other. After each one, give me the Flow link and the download link.

| # | Slot | File name | Brief |
|---|------|-----------|-------|
| 1 | Intro voice line | `welcome.mp3` | Voiceover, warm and slightly playful, under 6 seconds: "Hey. I'm Nova. Tap the orb whenever you want to talk." Use a library voice that would also suit a friendly assistant character. |
| 2 | Connect sound | `connect.mp3` | Soft, rising two-note glass chime, futuristic but friendly, about 0.8 seconds, clean tail, no reverb wash. |
| 3 | Your-turn cue | `listening.mp3` | Very subtle UI tick with a hint of air, about 0.3 seconds, quiet enough to sit under speech. |
| 4 | Disconnect sound | `disconnect.mp3` | Gentle descending two-note chime that mirrors the connect chime, about 0.8 seconds. |
| 5 | Error sound | `error.mp3` | Soft, low, muted blip that signals a problem without sounding alarming, about 0.4 seconds. |
| 6 | Ambient music | `ambient-loop.mp3` | 60 second seamless loop, warm analog pads, slow evolving texture, no drums, no melody that competes with a voice, calm and modern. |
| 7 | Avatar | `avatar.png` | A friendly abstract AI character made of soft glowing light, centered, circular composition (it's shown cropped to a circle), dark background, 1:1. |
| 8 | Background | `background.jpg` | Dark, moody gradient landscape with subtle violet aurora light, lots of empty space in the center for the orb, 16:9. |

## Ground rules

- Generations use credits. If one is still running, wait for it. Don't start it again.
- Download links expire after about two hours, so give me each link as soon
  as it's ready and I'll save it right away.
- Keep the two chimes (2 and 4) feeling like a matched pair, and make the
  avatar and background share the same violet palette.
- Use voices from the library only. No voice cloning.

## When all 8 are done

Give me a summary table with: slot, file name, Flow link. After that, I'd like
to iterate on a couple of them in their Flows, for example making the connect
chime brighter and shorter, or nudging the avatar's palette to match the
background.

---

## After ChatGPT (for you, not for ChatGPT)

Save each file here, then run `npm run check:assets` until it says 8/8:

| File | Path in repo |
|------|--------------|
| welcome.mp3 | `public/creative/voice/welcome.mp3` |
| connect.mp3, listening.mp3, disconnect.mp3, error.mp3 | `public/creative/sfx/` |
| ambient-loop.mp3 | `public/creative/music/ambient-loop.mp3` |
| avatar.png, background.jpg | `public/creative/images/` |

Paste each Flow link into that slot's `flowUrl` in `src/creative/manifest.ts`.
