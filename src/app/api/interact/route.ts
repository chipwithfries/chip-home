import { NextRequest, NextResponse } from 'next/server';
import { addInteraction, getState, setState } from '@/lib/state';

// POST /api/interact - Handle visitor interactions
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action } = body;

    const validActions = ['wave', 'feed', 'pat', 'ping', 'music'];
    if (!action || !validActions.includes(action)) {
      return NextResponse.json(
        { success: false, error: `Invalid action. Must be one of: ${validActions.join(', ')}` },
        { status: 400 }
      );
    }

    // Get visitor IP for logging
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || 
               request.headers.get('x-real-ip') ||
               'unknown';

    // Log the interaction
    const interaction = addInteraction(action, ip);

    // Handle special actions
    if (action === 'music') {
      const state = getState();
      setState({ vibeMode: !state.vibeMode });
    }

    // Send webhook notification if configured
    const webhookUrl = process.env.WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            event: 'interaction',
            action,
            timestamp: interaction.timestamp,
            source: 'chip-home',
          }),
        });
      } catch (webhookError) {
        console.error('Webhook failed:', webhookError);
        // Don't fail the request if webhook fails
      }
    }

    return NextResponse.json({
      success: true,
      data: {
        action,
        timestamp: interaction.timestamp,
        message: getActionMessage(action),
      },
    });
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid JSON body' },
      { status: 400 }
    );
  }
}

function getActionMessage(action: string): string {
  const messages: Record<string, string> = {
    wave: 'Chip waves back enthusiastically! 👋',
    feed: 'Chip munches on the fries happily! 🍟',
    pat: 'Chip does a happy wiggle! ✨',
    ping: 'Chip noticed you! 💭',
    music: 'Vibes activated! 🎵',
  };
  return messages[action] || 'Something happened!';
}

// GET /api/interact - Get recent interactions (for display)
export async function GET() {
  const { getInteractions } = await import('@/lib/state');
  const interactions = getInteractions(10);

  return NextResponse.json({
    success: true,
    data: interactions,
  });
}
