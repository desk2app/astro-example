import type { APIRoute } from 'astro';
import { desk2app } from '../../../lib/desk2app';

export const POST: APIRoute = async ({ locals }) => {
  if (!locals.user) return new Response('Unauthorized', { status: 401 });

  const link = await desk2app().pairing.create({ userId: locals.user.id, displayName: locals.user.name });
  return Response.json(link); // { url, code, expiresAt }
};
