import { NextRequest, NextResponse } from 'next/server';
import { getState, setState, ChipState } from '@/lib/state';

// Verify API key for protected endpoints
function verifyApiKey(request: NextRequest): boolean {
  const apiKey = process.env.CHIP_API_KEY;
  if (!apiKey) return true; // No API key configured = open access (for dev)
  
  const authHeader = request.headers.get('Authorization');
  const providedKey = authHeader?.replace('Bearer ', '');
  
  return providedKey === apiKey;
}

// GET /api/status - Get current status (public)
export async function GET() {
  const state = getState();
  
  return NextResponse.json({
    success: true,
    data: state,
  });
}

// POST /api/status - Update status (protected)
export async function POST(request: NextRequest) {
  if (!verifyApiKey(request)) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized' },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const { activity, detail, vibeMode } = body;

    // Validate activity
    const validActivities = ['working', 'music', 'thinking', 'idle', 'excited', 'learning'];
    if (activity && !validActivities.includes(activity)) {
      return NextResponse.json(
        { success: false, error: `Invalid activity. Must be one of: ${validActivities.join(', ')}` },
        { status: 400 }
      );
    }

    const updates: Partial<ChipState> = {};
    if (activity !== undefined) updates.activity = activity;
    if (detail !== undefined) updates.detail = detail;
    if (vibeMode !== undefined) updates.vibeMode = vibeMode;

    const newState = setState(updates);

    return NextResponse.json({
      success: true,
      data: newState,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid JSON body' },
      { status: 400 }
    );
  }
}
