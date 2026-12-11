import { defineMiddleware } from 'astro:middleware';

// Replace with your own auth (Better Auth, Lucia, Supabase, a session cookie...).
// desk2app only needs a stable id for the logged-in user.
export const onRequest = defineMiddleware((context, next) => {
  context.locals.user = { id: 'demo-user', name: 'Demo user' };
  return next();
});
