import { Desk2App } from '@desk2app/sdk';
import { DESK2APP_API_KEY } from 'astro:env/server';

// Server-only: astro:env/server can't be imported in client code.
export const desk2app = () => new Desk2App({ apiKey: DESK2APP_API_KEY });
