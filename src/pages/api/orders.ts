import type { APIRoute } from 'astro';
import { desk2app } from '../../lib/desk2app';

export const POST: APIRoute = async ({ request }) => {
  const order = await request.json(); // save it in your database first

  await desk2app().notifications.send({
    userId: order.ownerId,
    title: `New order #${order.id}`,
    body: `€${order.total} from ${order.customer}`,
    deepLink: `/orders/${order.id}`,
    dedupeKey: `order-${order.id}`,
  });
  return Response.json({ ok: true });
};
