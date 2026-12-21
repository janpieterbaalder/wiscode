// Ingang voor vite-catalog.ts: de catalogus uit de volledige inhoud.
import { entries } from './all';
import { toCatalog } from './catalog';

export const catalog = toCatalog(entries);
