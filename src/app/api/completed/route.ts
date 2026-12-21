import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const REDIS_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const KEY = 'daf_kg_completed_indicators';

export async function GET() {
  if (!REDIS_URL || !REDIS_TOKEN) {
    return NextResponse.json({ completed: [], error: 'Missing env vars' }, { status: 200 });
  }

  try {
    const res = await fetch(`${REDIS_URL}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${REDIS_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(['GET', KEY]),
      cache: 'no-store',
    });

    const data = await res.json();
    const raw = data?.result;
    const completed = typeof raw === 'string' ? JSON.parse(raw) : Array.isArray(raw) ? raw : [];
    return NextResponse.json({ completed });
  } catch (err) {
    return NextResponse.json({ completed: [], error: String(err) }, { status: 200 });
  }
}

export async function POST(req: Request) {
  if (!REDIS_URL || !REDIS_TOKEN) {
    return NextResponse.json({ error: 'Database not configured' }, { status: 500 });
  }

  try {
    const { completed } = await req.json();
    const valueToStore = JSON.stringify(Array.isArray(completed) ? completed : []);

    const res = await fetch(`${REDIS_URL}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${REDIS_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(['SET', KEY, valueToStore]),
    });

    const data = await res.json();
    return NextResponse.json({ success: true, result: data, completed });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
