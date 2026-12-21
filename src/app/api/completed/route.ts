import { NextResponse } from 'next/server';

const REDIS_URL = process.env.KV_REST_API_URL;
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN;
const KEY = 'daf_kg_completed_indicators';

export async function GET() {
  if (!REDIS_URL || !REDIS_TOKEN) {
    return NextResponse.json({ completed: [] }, { status: 200 });
  }

  try {
    const res = await fetch(`${REDIS_URL}/get/${KEY}`, {
      headers: { Authorization: `Bearer ${REDIS_TOKEN}` },
      cache: 'no-store',
    });
    const data = await res.json();
    const completed = data.result ? JSON.parse(data.result) : [];
    return NextResponse.json({ completed });
  } catch {
    return NextResponse.json({ completed: [] }, { status: 200 });
  }
}

export async function POST(req: Request) {
  if (!REDIS_URL || !REDIS_TOKEN) {
    return NextResponse.json({ error: 'Database not configured' }, { status: 500 });
  }

  try {
    const { completed } = await req.json();
    await fetch(`${REDIS_URL}/set/${KEY}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${REDIS_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(JSON.stringify(completed)),
    });
    return NextResponse.json({ success: true, completed });
  } catch {
    return NextResponse.json({ error: 'Failed to save' }, { status: 500 });
  }
}
