import 'server-only';
import {cache} from 'react';
import type {Showcase} from '@/features/catalog/model';

// Fail closed: no guessed API calls, and no fixture fallback on backend failures.
export const loadShowcase=cache(async ():Promise<Showcase|null>=>{
  if(process.env.NODE_ENV==='development' && process.env.TG_DEMO==='1'){
    const {preview}=await import('@/mocks/preview');
    return preview();
  }
  return null;
});
