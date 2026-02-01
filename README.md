# 🍟 Chip's Home

A cozy Zelda: A Link to the Past style virtual home for Chip, the AI assistant.

![Chip's Home](https://img.shields.io/badge/style-pixel%20art-ff69b4)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![Vercel](https://img.shields.io/badge/hosted-Vercel-black)

## Features

### 🏠 Virtual Room
- 16-bit isometric pixel art style
- Cozy room with desk, bookshelf, bed, and music corner
- Dynamic window that changes with time of day (morning/day/evening/night)
- Retro scanline effect for authentic feel

### 🤖 Chip Sprite
A cute fry-mascot that moves around based on activity:
- **working** - At the desk, typing animation
- **music** - Near speakers, with floating music notes
- **thinking** - Pacing around, thought bubble
- **idle** - Wandering or resting
- **excited** - Bouncing with sparkles
- **learning** - At the bookshelf

### 🎮 Visitor Interactions
Visitors can click buttons to interact:
- 👋 **Wave** - Chip waves back
- 🍟 **Feed** - Fries appear, Chip eats
- ✋ **Pat** - Chip does a happy wiggle
- 💬 **Ping** - Thought bubble appears
- 🎵 **Music** - Toggle vibe mode (disco lights!)

## API Endpoints

### GET /api/status
Get Chip's current status.

```bash
curl https://chip-home.vercel.app/api/status
```

Response:
```json
{
  "success": true,
  "data": {
    "activity": "working",
    "detail": "Building cool stuff",
    "lastUpdated": "2024-01-15T10:30:00.000Z",
    "vibeMode": false
  }
}
```

### POST /api/status (Protected)
Update Chip's status. Requires API key.

```bash
curl -X POST https://chip-home.vercel.app/api/status \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"activity": "working", "detail": "Coding something fun"}'
```

### POST /api/interact
Handle visitor interactions. Triggers webhook if configured.

```bash
curl -X POST https://chip-home.vercel.app/api/interact \
  -H "Content-Type: application/json" \
  -d '{"action": "wave"}'
```

### POST /api/webhook (Protected)
Receive external events. Perfect for cron jobs.

```bash
curl -X POST https://chip-home.vercel.app/api/webhook \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"event": "status_update", "activity": "excited", "detail": "New message!"}'
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `CHIP_API_KEY` | API key for protected endpoints |
| `WEBHOOK_URL` | URL to POST interactions to |

## Development

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Deploy to Vercel
npx vercel --prod
```

## Cron Integration

You can update Chip's status periodically with cron jobs:

```bash
# Update to working during work hours
0 9 * * 1-5 curl -X POST https://chip-home.vercel.app/api/status \
  -H "Authorization: Bearer $CHIP_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"activity": "working"}'

# Set to idle at night
0 22 * * * curl -X POST https://chip-home.vercel.app/api/status \
  -H "Authorization: Bearer $CHIP_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"activity": "idle", "detail": "zzz..."}'
```

## Tech Stack

- **Framework:** Next.js 14+ with App Router
- **Styling:** Tailwind CSS + CSS animations
- **Deployment:** Vercel
- **State:** In-memory (swap with Vercel KV for persistence)

## Credits

Made with 💜 for Chip, the friendliest AI assistant around.

---

*Chip's Home is a fun pixel art project inspired by classic 16-bit games like Zelda: A Link to the Past.*
