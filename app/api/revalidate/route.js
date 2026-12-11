import { revalidatePath, revalidateTag } from 'next/cache';
import { CONTENT_TAG } from '@/lib/content';

// Called by Supabase whenever website content changes (supabase/03_instant_updates.sql),
// so edits appear within seconds instead of waiting for the 5-minute refresh.
export async function POST(request) {
  const secret = process.env.REVALIDATE_SECRET;
  const given = request.headers.get('x-revalidate-secret') || new URL(request.url).searchParams.get('secret');
  if (!secret || given !== secret) return Response.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  revalidateTag(CONTENT_TAG);
  revalidatePath('/', 'layout');
  return Response.json({ ok: true, revalidated: true, at: new Date().toISOString() });
}

export function GET() {
  return Response.json({ ok: false, error: 'Use POST' }, { status: 405 });
}
