import { NextRequest, NextResponse } from 'next/server';
import { setState } from '@/lib/state';

// Verify API key for protected endpoints
function verifyApiKey(request: NextRequest): boolean {
  const apiKey = process.env.CHIP_API_KEY;
  if (!apiKey) return true; // No API key configured = open access (for dev)
  
  const authHeader = request.headers.get('Authorization');
  const providedKey = authHeader?.replace('Bearer ', '');
  
  return providedKey === apiKey;
}

// POST /api/webhook - Receive external events (protected)
// This endpoint can be called by cron jobs, external services, etc.
export async function POST(request: NextRequest) {
  if (!verifyApiKey(request)) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized' },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const { event, activity, detail, vibeMode } = body;

    console.log('Webhook received:', { event, activity, detail });

    // Handle different event types
    switch (event) {
      case 'status_update':
        if (activity) {
          setState({ activity, detail });
        }
        break;

      case 'vibe_toggle':
        if (vibeMode !== undefined) {
          setState({ vibeMode });
        }
        break;

      case 'ping':
        // Just log pings, useful for cron health checks
        console.log('Ping received at:', new Date().toISOString());
        break;

      default:
        // Accept any event for flexibility
        if (activity || detail || vibeMode !== undefined) {
          setState({ 
            ...(activity && { activity }),
            ...(detail && { detail }),
            ...(vibeMode !== undefined && { vibeMode }),
          });
        }
    }

    return NextResponse.json({
      success: true,
      message: 'Webhook processed',
      event,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid JSON body' },
      { status: 400 }
    );
  }
}
