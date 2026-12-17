import {spawn} from 'node:child_process';
import {createRequire} from 'node:module';
if(process.env.NODE_ENV==='production') throw Error('The showroom is development-only.');
const require=createRequire(import.meta.url);
const child=spawn(process.execPath,[require.resolve('next/dist/bin/next'),'dev','--webpack',...process.argv.slice(2)],{stdio:'inherit',env:{...process.env,TG_DEMO:'1'}});
for (const signal of ['SIGINT','SIGTERM']) process.once(signal,()=>child.kill(signal));
child.once('exit',code=>process.exit(code??1));
