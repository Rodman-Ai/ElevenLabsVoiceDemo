# Recording plan (API Brief 7: ElevenCreative MCP)

Target takeaway: *"My product can look and sound finished in the session where I built it."*

## Shot list

1. **Cold open, finished result with sound (0:00 to 0:08).**
   `npm run dev`, open `/?clean=1`. Splash plays the welcome line, tap the orb,
   connect chime, ambient bed, a quick exchange with Nova (music ducks under her voice).
2. **Sponsor line (inside the first 30 seconds on YouTube).**
   Say it is sponsored by ElevenLabs.
3. **The "before" (0:08 to 0:15).** Same app at `/?placeholders=1&clean=1`.
   Beeps, drone, grey circle. "This is what it sounded like an hour ago."
4. **The real session (bulk of the video).** In the assistant, with the
   ElevenCreative MCP: the opening prompt, then a few slots on screen. Show the
   prompt, the tool running and the result.
5. **The Flow.** Open at least one result as its editable Flow and make one
   tweak (for example "make the chime brighter").
6. **Landing it in the build.** Save the file into `public/creative/`, refresh,
   `Assets 8/8` in the dev panel (or `npm run check:assets`).
7. **Close.** Finished app again, then the CTA.

## Say / do not say

- Call it **the ElevenCreative MCP**. Say **ElevenLabs** as one word.
- Where it works: **"currently available in ChatGPT."** Do not name other
  assistants yet, and do not show any other assistant's setup.
- Facts you can use: one OAuth sign-in, no API keys, no server; production
  ElevenLabs audio models plus 50+ image and video models through one
  connector; every result is a Flow you can keep editing.
- Off-limits: voice cloning through the MCP, pricing, trials, discounts,
  comparisons with other tools, telling people to switch or connect both MCPs,
  unreleased connectors, API keys or account settings on screen, commission or
  payout terms.

## Before posting

- [ ] `#ad #ElevenAPIPartner` before the fold, tag @elevenlabs, paid partnership label on
- [ ] YouTube: "Includes paid promotion" ticked
- [ ] Script and draft sent to Chris (approval takes up to 3 business days)
- [ ] Tracked link with your utm_source, plus PartnerStack link where allowed
- [ ] Wave 2 links only after the launch embargo lifts
- [ ] No API keys, `.env.local` or dashboard settings visible in any frame

## Note on this repo

The app's runtime conversation uses ElevenLabs Agents; the ElevenCreative MCP
is used during the build to create its assets. For the recording, run the MCP
session in ChatGPT, which is where the brief says it is currently available.
