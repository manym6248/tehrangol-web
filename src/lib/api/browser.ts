import 'client-only';
import createClient from 'openapi-fetch';

// Instantiate with generated paths only after the official contract is checked in.
export function browserClient<Paths extends {}>(csrf:()=>string|undefined){
  const client=createClient<Paths>({baseUrl:'/api/v1',credentials:'same-origin',cache:'no-store',redirect:'error'});
  client.use({onRequest({request}){
    const url=new URL(request.url,window.location.origin);
    if(url.origin!==window.location.origin||!url.pathname.startsWith('/api/v1/')) throw Error('Unexpected API destination');
    if(!['GET','HEAD','OPTIONS'].includes(request.method)){
      const token=csrf();
      if(!token) throw Error('CSRF token required');
      request.headers.set('X-CSRF-Token',token);
      if(url.pathname==='/api/v1/orders'&&request.method==='POST'&&!request.headers.get('Idempotency-Key')) throw Error('Order intent key required');
    }
    return request;
  }});
  return client;
}
