import 'server-only';
import {http,HttpResponse} from 'msw';
import {setupServer} from 'msw/node';
import {fixtures} from './fixtures';

// Intercept one reserved, non-API URL in the local Node dev process only.
const resource='https://tehrangol.invalid/provisional/showcase';
const state=globalThis as typeof globalThis & { tgPreview?:ReturnType<typeof setupServer> };
export async function preview(){
  if(process.env.NODE_ENV!=='development'||process.env.TG_DEMO!=='1') throw Error('Preview disabled');
  const handler=http.get(resource,()=>HttpResponse.json(fixtures));
  if(!state.tgPreview){
    state.tgPreview=setupServer(handler);
    state.tgPreview.listen({onUnhandledRequest:'bypass'});
  }else state.tgPreview.resetHandlers(handler);
  const r=await fetch(resource,{cache:'no-store'});
  if(!r.ok)throw Error('Showroom unavailable');
  return r.json() as Promise<typeof fixtures>;
}
