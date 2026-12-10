# Agent setup

The live conversation runs on an ElevenLabs Agent. The app connects with a
**public Agent ID**, so the browser never holds an API key.

1. In the ElevenLabs dashboard, open **Agents** and create a new agent.
2. **System prompt** (starting point):
   > You are Nova, a warm, quick-witted voice companion inside a demo app.
   > Keep replies to one to three short sentences. Ask a follow-up question
   > when it helps the conversation keep moving. Never read out lists or URLs.
3. **First message:** `Hey, it's Nova. What's on your mind?`
4. **Voice:** pick the voice that matches your welcome line from the
   ElevenCreative MCP, so the splash intro and the live agent sound like the
   same character.
5. **Security:** keep authentication off (public agent) for local demos, and
   add your dev and production origins to the allowlist.
6. Copy the **Agent ID** into `.env.local`:
   ```
   VITE_ELEVENLABS_AGENT_ID=agent_xxxxxxxx
   ```
7. `npm run dev`, tap through the splash, tap the orb, allow the mic, talk.

Do not show the dashboard's API key or account settings pages on screen when
recording.
